const mysql = require('mysql2/promise');
const Car = require('../models/carModel');

// Função auxiliar para conexão
async function getConnection() {
  return await mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'loja_de_carros'
  });
}

// GET todos
async function getALLCars() {
  const conn = await getConnection();
  try {
    const [rows] = await conn.execute('SELECT * FROM cars');
    return rows.map(row => new Car(row.id, row.model, row.year, row.color, row.price));
  } finally {
    conn.end();
  }
}

// GET por ID
async function getCarByID(id) {
  const conn = await getConnection();
  try {
    const [rows] = await conn.execute('SELECT * FROM cars WHERE id = ?', [id]);
    if (!rows[0]) return null;
    return new Car(rows[0].id, rows[0].model, rows[0].year, rows[0].color, rows[0].price);
  } finally {
    conn.end();
  }
}

// POST criar
async function createCar(carData) {
  const conn = await getConnection();
  try {
    const [result] = await conn.execute(
      'INSERT INTO cars (model, year, color, price) VALUES (?, ?, ?, ?)',
      [carData.model, carData.year, carData.color, carData.price]
    );
    return result.insertId;
  } finally {
    conn.end();
  }
}

// PUT atualizar
async function updateCar(id, updates) {
  const conn = await getConnection();
  try {
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(updates), id];
    const [result] = await conn.execute(`UPDATE cars SET ${fields} WHERE id = ?`, values);
    return result.affectedRows > 0;
  } finally {
    conn.end();
  }
}

// DELETE
async function deleteCar(id) {
  const conn = await getConnection();
  try {
    const [result] = await conn.execute('DELETE FROM cars WHERE id = ?', [id]);
    return result.affectedRows > 0;
  } finally {
    conn.end();
  }
}

module.exports = { getALLCars, getCarByID, createCar, updateCar, deleteCar };