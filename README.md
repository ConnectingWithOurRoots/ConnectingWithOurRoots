# ConnectingWithOurRoots

## Despliegue

Este repositorio puede funcionar con GitHub Pages para el frontend y Render para la API con SQLite.

### Opción 1: GitHub Pages + Render

1. Publica este mismo repo en Render usando [render.yaml](render.yaml).
2. Render te dará una URL pública como `https://tu-servicio.onrender.com`.
3. En [index.html](index.html) coloca esa URL en `comments-api-base`.

```html
<meta name="comments-api-base" content="https://tu-servicio.onrender.com">
```

Con eso, GitHub Pages envía los comentarios a la API de Render y la API los guarda en SQLite con disco persistente.

### Opción 2: todo local con Docker

```bash
docker compose up --build
```

La app queda disponible en `http://localhost:3000`.

### Qué incluye

- `server.js` sirve el frontend estático y la API de comentarios.
- `comments.db` almacena los comentarios con SQLite dentro del mismo proyecto cuando ejecutas localmente.
- En Docker, la base se guarda en `./data/comments.db`.
- `index.html` usa la API relativa `/api/comments`, así que funciona igual en local y en Docker.

### Si lo ejecutas sin Docker

```bash
npm install
npm start
```

### Nota sobre GitHub Pages

GitHub Pages solo sirve el frontend estático. Para que los comentarios persistan, necesita apuntar a una API externa. La forma más cercana a tu otro proyecto es Render + SQLite en este mismo repo.