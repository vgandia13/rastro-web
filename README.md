# Rastro web

Web de **Rastro**, la app de compraventa de segunda mano: ver anuncios y filtrarlos, hacer ofertas, publicar un anuncio y, como vendedor, cambiarle el precio o borrarlo.

Tecnologías: React 19 + TypeScript (Vite), React Router, Redux Toolkit + RTK Query, Context (usuario actual), React Hook Form + Zod y CSS Modules.

## En internet

- **Web (Netlify):** https://rastro-web-victor.netlify.app
- **API (Render):** https://api-rastro-eyyo.onrender.com/api (por ejemplo, [`/api/health`](https://api-rastro-eyyo.onrender.com/api/health)), con la base de datos en MongoDB Atlas.

La API está en el plan gratuito de Render: si lleva un rato sin usarse, la primera carga tarda hasta un minuto (la web avisa).

## Cómo arrancarla

```bash
npm install
cp .env.example .env   # VITE_API_URL: mi API (en local, http://localhost:3000/api)
npm run dev            # http://localhost:5173
```

`npm run lint` y `npm run build` revisan el código.

La versión con json-server está en la etiqueta [`v1-json-server`](../../tree/v1-json-server) (`npm run api` + `VITE_API_URL=http://localhost:3001`).

La API no tiene login: el desplegable **"Soy..."** de la cabecera simula quién eres.

## Capturas

### Listado con filtros
![Filtros](docs/02_filtros.png)

### Ficha como comprador
![Ficha comprador](docs/03_ficha.png)

### Ficha como vendedor
![Ficha vendedor](docs/05_ficha_vendedor.png)

### Publicar
![Publicar](docs/06_publicar_validacion.png)
