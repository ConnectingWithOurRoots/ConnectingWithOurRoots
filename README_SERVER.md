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
- La base de datos SQLite se guarda en `comments.db` dentro de este repositorio cuando corres el servidor localmente.
- Si usas Docker, la base de datos queda en `./data/comments.db`.
- Si despliegas en Render, usa la ruta `DB_PATH=/opt/render/project/src/data/comments.db`.
- El frontend en GitHub Pages debe apuntar a la URL pública de la API con `comments-api-base`.

Docker:

- La imagen expone el puerto `3000`.
- `docker-compose.yml` monta `./data` para que la base persista fuera del contenedor.