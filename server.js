const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // para servir index.html, css y js

// Ruta para obtener todos los contactos
app.get('/api/contacts', (req, res) => {
  db.query('SELECT * FROM contacts', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});


// Ruta para agregar un nuevo contacto
app.post('/api/contacts', (req, res) => {
  const { name, phone } = req.body;
  db.query('INSERT INTO contacts (name, phone) VALUES (?, ?)', [name, phone], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ id: result.insertId });
  });
});

// Ruta para actualizar un contacto
app.put('/api/contacts/:id', (req, res) => {
  const { name, phone } = req.body;
  const { id } = req.params;
  db.query('UPDATE contacts SET name = ?, phone = ? WHERE id = ?', [name, phone, id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// Ruta para eliminar un contacto
app.delete('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM contacts WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
