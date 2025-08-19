// db.js

const mysql = require('mysql2');
require('dotenv').config(); // Cargar variables de entorno del archivo .env

// Crear la conexión con los datos del archivo .env
const connection = mysql.createConnection({
  host: process.env.DB_HOST,       // Ej: 'localhost'
  user: process.env.DB_USER,       // Ej: 'root'
  password: process.env.DB_PASSWORD, // Ej: ''
  database: process.env.DB_NAME,   // Ej: 'contactos'
  port: process.env.DB_PORT || 3306 // Puerto por defecto de MySQL
});

// Probar conexión
connection.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar a la base de datos:', err.message);
  } else {
    console.log('✅ Conexión exitosa a la base de datos MySQL');
  }
});

module.exports = connection;
