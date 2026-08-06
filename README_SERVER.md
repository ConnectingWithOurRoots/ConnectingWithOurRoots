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
- Si quieres mantener copias locales en el navegador, la app sigue guardando en IndexedDB como fallback.
- Para importar comentarios locales a la DB central, publica manualmente desde la consola del navegador (o reenviando con el formulario cuando el servidor esté en marcha).