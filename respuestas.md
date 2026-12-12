# Respuestas

## Pregunta 1

`searchParams` es estado de React Router: si lo cambiara directamente (`searchParams.set(...)`), estaría mutando el objeto que React ya conoce y no sabría que ha cambiado (es el mismo objeto). Con `new URLSearchParams(searchParams)` hago una copia, la cambio y se la paso entera a `setSearchParams`: un estado nuevo, así React Router actualiza la URL y la página se vuelve a pintar.

## Pregunta 2

Por los tags de RTK Query. `getOffers` (el de `OfferList`) declara `providesTags: ["Offer"]` y `createOffer` (el de `OfferForm`) declara `invalidatesTags: ["Offer"]`. Al crear la oferta, RTK Query marca como viejos los datos con ese tag y vuelve a pedir `GET /offers?listingId=...`; `OfferList` recibe la lista nueva sola. Los dos componentes comparten la caché del store, no props.

## Pregunta 3

Con Luis sale "Tu anuncio" (cambiar precio y borrar); con Ana, el formulario "Hacer una oferta". La ficha llama a `useCurrentUser()`, que lee el Context: cuando el desplegable llama a `changeUser`, el `CurrentUserProvider` cambia su estado y React vuelve a pintar todos los componentes que leen ese contexto. El anuncio **no** se vuelve a pedir: en Red no sale ningún `GET /listings/listing-1` al cambiar de usuario (lo comprobé: 0 peticiones); sale de la caché de RTK Query y solo cambia `isSeller`.
