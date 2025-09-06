// config/db.js
require('dotenv').config();
const mysql = require('mysql2');

// Create a connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'lab_crud',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Optional: quick handshake/diagnostic
pool.getConnection((err, conn) => {
  if (err) {
    console.error('❌ DB pool connection failed:', err.message);
    return;
  }
  console.log('✅ MySQL pool: connected (threadId:', conn.threadId + ')');
  conn.release();
});

module.exports = pool; // export pool
