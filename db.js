const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // Cambia si tu usuario de BD es diferente
  password: '',      // Pon tu contraseña si tienes una, si no, déjalo vacío
  database: 'guardiapro_db'
});

db.connect(err => {
  if (err) {
    console.error('Error al conectar a la BD:', err);
    return;
  }
  console.log("Conectado exitosamente a la base de datos GuardiaPro");
});

module.exports = db;