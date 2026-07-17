const express = require('express');
const app = express();
const db = require('./db'); // Asegúrate de que tu archivo db.js esté en la misma carpeta

app.use(express.json());
app.use(express.static('.')); // Esto sirve tu archivo index.html automáticamente

app.post('/novedades', (req, res) => {
    // Los nombres aquí coinciden exactamente con la estructura de tu tabla
    const { id_guardia, descripcion } = req.body; 

    const sql = "INSERT INTO NOVEDADES (id_guardia, descripcion) VALUES (?, ?)";
    
    db.query(sql, [id_guardia, descripcion], (err, result) => {
        if (err) {
            console.error("--- ERROR EN BD ---", err);
            return res.status(500).send("Error al registrar: " + err.message);
        }
        res.send("Reporte registrado correctamente");
    });
});