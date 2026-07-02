const express = require('express');
const cors = require('cors');
const multer = require('multer');
const sqlite3 = require('sqlite3').verbose();

const app = express();

// ⚠️ EL CAMBIO VITAL PARA LA NUBE:
// Los servicios en la nube no te dejan elegir el puerto (te asignan uno al azar).
// Esta línea dice: "Usa el puerto de la nube, y si estoy en mi PC, usa el 3000".
const puerto = process.env.PORT || 3000;

// Configuración de Middlewares
app.use(cors());
app.use(express.json());

// Configuración básica de Multer
const upload = multer({ dest: 'uploads/' });

// Conexión a SQLite 
const db = new sqlite3.Database(':memory:', (err) => {
    if (err) {
        console.error('Error al conectar a la base de datos', err.message);
    } else {
        console.log('Conectado a la base de datos SQLite.');
    }
});

// Ruta principal
app.get('/', (req, res) => {
    res.send('¡Hola! El servidor Revionix ya está configurado para la nube ☁️🚀');
});

// Iniciar el servidor
app.listen(puerto, () => {
    console.log(`Servidor activo y escuchando en el puerto ${puerto}`);
});