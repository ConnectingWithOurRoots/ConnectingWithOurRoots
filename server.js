const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'comments.db');
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    createdAt TEXT NOT NULL
  )`);
});

// Serve static files (index.html and assets)
app.use(express.static(path.join(__dirname)));

// API: list comments
app.get('/api/comments', (req, res) => {
  db.all('SELECT id, text, createdAt FROM comments ORDER BY datetime(createdAt) ASC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// API: add comment
app.post('/api/comments', (req, res) => {
  const { text, createdAt } = req.body || {};
  if (!text) return res.status(400).json({ error: 'text required' });
  const created = createdAt || new Date().toISOString();
  const stmt = db.prepare('INSERT INTO comments (text, createdAt) VALUES (?, ?)');
  stmt.run(text, created, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, text, createdAt: created });
  });
  stmt.finalize();
});

// API: delete single comment
app.delete('/api/comments/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ error: 'invalid id' });
  db.run('DELETE FROM comments WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// API: clear all
app.delete('/api/comments', (req, res) => {
  db.run('DELETE FROM comments', [], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// Admin UI (simple)
app.get('/admin', (req, res) => {
  res.type('html').send(`
    <!doctype html>
    <html>
    <head>
      <meta charset="utf-8" />
      <title>Admin — Comentarios</title>
      <style>
        body{font-family:system-ui,Arial;margin:20px;background:#f6f4ee;color:#152A22}
        table{border-collapse:collapse;width:100%;background:#fff}
        th,td{border:1px solid #ddd;padding:8px;text-align:left}
        th{background:#eee}
        .btn{padding:6px 10px;border-radius:6px;border:none;cursor:pointer}
        .btn.del{background:#ef4123;color:#fff}
        .btn.clear{background:#0E5B3A;color:#fff;margin-bottom:10px}
      </style>
    </head>
    <body>
      <h2>Comentarios guardados (SQLite)</h2>
      <button class="btn clear" onclick="clearAll()">Borrar todos</button>
      <div id="msg"></div>
      <table id="tbl"><thead><tr><th>ID</th><th>Texto</th><th>CreatedAt</th><th>Acciones</th></tr></thead><tbody></tbody></table>
      <script>
        async function load(){
          const res = await fetch('/api/comments');
          const rows = await res.json();
          const tbody = document.querySelector('#tbl tbody');
          tbody.innerHTML = rows.map(function(r){
            return '<tr><td>'+r.id+'</td><td>'+escape(r.text)+'</td><td>'+r.createdAt+'</td><td><button class="btn del" onclick="del('+r.id+')">Eliminar</button></td></tr>';
          }).join('');
        }
        function escape(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
        async function del(id){
          if(!confirm('Eliminar comentario ' + id + '?')) return;
          await fetch('/api/comments/' + id, { method:'DELETE' });
          await load();
        }
        async function clearAll(){
          if(!confirm('Borrar todos los comentarios?')) return;
          await fetch('/api/comments', { method:'DELETE' });
          await load();
        }
        load();
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
