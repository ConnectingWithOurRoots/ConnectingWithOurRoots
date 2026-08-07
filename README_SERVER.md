Instrucciones para correr el servidor local y administrar comentarios

1) Instalar dependencias

```bash
npm install
```

2) Iniciar servidor

```bash
npm start
```

El servidor corre por defecto en http://localhost:3000

- La web principal se sirve en `/` (index.html).
- La API REST para comentarios:
  - `GET /api/comments` — lista comentarios
  - `POST /api/comments` — crea comentario con JSON { text, createdAt }
  - `DELETE /api/comments/:id` — elimina comentario por id
  - `DELETE /api/comments` — borra todos los comentarios

- Interfaz administrativa (SQL-like) disponible en `http://localhost:3000/admin`.

Notas:
- La base de datos SQLite se guarda en `comments.db` dentro de este repositorio.
- Si usas Docker, la base de datos queda en `./data/comments.db`.
- El sitio ya no guarda comentarios en el navegador; solo los persiste en la API conectada a SQLite.
- Para levantar todo junto con Docker, usa `docker compose up --build` desde la raíz del repo.
- Si abres `index.html` desde un host que no sea el mismo servidor Node, debes configurar `comments-api-base` o `window.COMMENTS_API_BASE`.

Docker:

- La imagen expone el puerto `3000`.
- `docker-compose.yml` monta `./data` para que la base persista fuera del contenedor.