# Rastro web

Web de **Rastro**, la app de compraventa de segunda mano: ver anuncios y filtrarlos, hacer ofertas, publicar un anuncio y, como vendedor, cambiarle el precio o borrarlo.

Tecnologías: React 19 + TypeScript (Vite), React Router, Redux Toolkit + RTK Query, Context (usuario actual), React Hook Form + Zod y CSS Modules.

## Cómo arrancarla

```bash
npm install
cp .env.example .env   # VITE_API_URL
npm run api            # json-server con db.json en el puerto 3001 (otra terminal)
npm run dev            # http://localhost:5173
```

`npm run lint` y `npm run build` revisan el código. Si `db.json` se llena de pruebas, cópiale encima `db.initial.json`.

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
