const mysql = require('mysql2/promise');
const db = require('./db');

const DB_HOST = 'localhost';
const DB_USER = 'root';
const DB_PASSWORD = '';
const DB_PORT = 3306;
const DB_NAME = 'user_db';

const initializeDatabase = async () => {
  // 1) Ensure DB exists (connect without specifying database)
  const admin = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    port: DB_PORT
  });
  await admin.execute(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await admin.end();

  // 2) Ensure tables exist inside DB
  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS products (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(150) NOT NULL,
      price DECIMAL(10,2) NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

const pingDatabase = async () => {
  await db.execute('SELECT 1');
  return true;
};

module.exports = { initializeDatabase, pingDatabase };

