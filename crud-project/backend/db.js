const mysql = require("mysql2");


const connectionConfig = {
  host: "localhost",
  user: "root",
  password: "Arun@1210",
};

const pool = mysql.createPool(connectionConfig).promise();

async function initializeDatabase() {
  try {
    
    await pool.query(`CREATE DATABASE IF NOT EXISTS crud_app`);
    console.log("Database 'crud_app' verified/created");

    
    const db = mysql.createPool({
      ...connectionConfig,
      database: "crud_app",
    }).promise();

    
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        age INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await db.query(createTableQuery);
    console.log("Table 'students' verified/created");

    return db;
  } catch (err) {
    console.error("Database initialization failed:", err.message);
    throw err;
  }
}

module.exports = initializeDatabase;
