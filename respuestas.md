# Respuestas

## Pregunta 1

`searchParams` es estado de React Router: si lo cambiara directamente (`searchParams.set(...)`), estaría mutando el objeto que React ya conoce y no sabría que ha cambiado (es el mismo objeto). Con `new URLSearchParams(searchParams)` hago una copia, la cambio y se la paso entera a `setSearchParams`: un estado nuevo, así React Router actualiza la URL y la página se vuelve a pintar.

## Pregunta 2

Por los tags de RTK Query. `getOffers` (el de `OfferList`) declara `providesTags: ["Offer"]` y `createOffer` (el de `OfferForm`) declara `invalidatesTags: ["Offer"]`. Al crear la oferta, RTK Query marca como viejos los datos con ese tag y vuelve a pedir `GET /offers?listingId=...`; `OfferList` recibe la lista nueva sola. Los dos componentes comparten la caché del store, no props.

## Pregunta 3

Con Luis sale "Tu anuncio" (cambiar precio y borrar); con Ana, el formulario "Hacer una oferta". La ficha llama a `useCurrentUser()`, que lee el Context: cuando el desplegable llama a `changeUser`, el `CurrentUserProvider` cambia su estado y React vuelve a pintar todos los componentes que leen ese contexto. El anuncio **no** se vuelve a pedir: en Red no sale ningún `GET /listings/listing-1` al cambiar de usuario (lo comprobé: 0 peticiones); sale de la caché de RTK Query y solo cambia `isSeller`.

## Pregunta 4

El navegador, antes de un `PATCH` o un `DELETE` a otro origen, hace una petición previa `OPTIONS` (preflight) y solo envía la de verdad si la API dice que ese método está permitido. Sin `PATCH` fallaría **cambiar el precio** (SellerPanel) y sin `DELETE`, **borrar el anuncio**. `Content-Type: application/json` tampoco es una cabecera "simple", así que también dispara el preflight: sin ella en `Access-Control-Allow-Headers` fallarían todas las peticiones con body JSON: **ofertar** (`POST /offers`), **publicar** (`POST /listings`) y también el cambio de precio. Los `GET` funcionarían igual.

## Pregunta 5

Con mi API, el Seat tenía 348 visitas. Al volver al listado y entrar otra vez seguía en 348; al recargar subió a 349. Mi API suma una visita en cada `GET /listings/:id`, pero al volver a la ficha RTK Query no hace esa petición: el anuncio ya está en su caché (lo guarda 60 segundos después de dejar de usarse) y lo enseña sin preguntar. Al recargar, la caché (que vive en memoria) se borra, la web vuelve a pedir el anuncio y la API suma la visita.

## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Al pulsar un anuncio: "Ese anuncio no existe.". En Red, `GET /api/listings/undefined` → `400`, y en la consola el aviso de la `key` | Mi API devuelve el id de MongoDB como `_id`; la web usaba `listing.id`, que no existía | `transformResponse` con una función `withId` que convierte `_id` en `id` en todos los endpoints (`api.ts`) | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Móviles hasta 200 € también enseñaba el iPhone (380 €) | El filtro de mi API se llama `maxPrice`; `price:lte` es de json-server y mi API lo ignora | `params: { category, city, maxPrice }` en `getListings` (`api.ts`). Quité `_sort`: la API ya ordena por fecha | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Ficha del Seat: "Ofertas (0)". En Red, `404`: `No existe la ruta GET /api/offers?_sort=-createdAt` | Mi API da las ofertas en `GET /api/listings/:id/offers`, no en `/offers?listingId=` | `getOffers` con la URL nueva (`api.ts`). La oferta guarda `listing: { id, title, price }`, no `listingId`: cambié el tipo `Offer` (`types.ts`) | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Ofertar: `400` `listingId no tiene un formato válido` (y con el id ya arreglado, `buyerId no tiene un formato válido`) | `POST /offers` espera `{ listingId, buyerId, amount }`; el estado, la fecha y el nombre del comprador los pone la API | `OfferForm.tsx` manda solo esos tres campos; `NewOffer` en `types.ts` | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Publicar: `400` `sellerId no tiene un formato válido` | `POST /listings` espera `sellerId`; el estado, las visitas, la fecha y el vendedor los pone la API | `NewListingPage.tsx` manda `{ ...data, sellerId: user.id }`; `NewListing` en `types.ts` | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Cambiar el precio: `PATCH /api/listings/undefined` → `400` | El mismo `_id` del primer error | Arreglado con el mismo `withId` | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
