# ConnectingWithOurRoots

## Despliegue

Este repositorio ahora incluye todo lo necesario para levantar la aplicación completa en un solo contenedor: frontend, API y SQLite.

### Opción recomendada: Docker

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

GitHub Pages solo sirve el frontend estático. Si quieres usar ese dominio público con comentarios persistentes, necesitas servir esta misma app desde Node/Docker en otro host. El código ya quedó preparado para eso, pero GitHub Pages por sí solo no ejecuta SQLite ni `server.js`.