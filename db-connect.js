//Tener tu conexión a la base de datos configurada (pool).
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

module.exports = pool;
// Función asíncrona para verificar la conexión
async function verificarConexion() {
  try {
    
    const client = await pool.connect();

    console.log('Conexión exitosa a la base de datos');

    client.release();

  } catch (err) {
    console.error('Error al conectar a la base de datos');
    console.error(err);
  }
}

// Ejecución de función
verificarConexion();