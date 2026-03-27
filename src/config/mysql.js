const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'loja_de_carros',
    waitForConnections: true,  // "not a function"
    connectionLimit: 10,
    queueLimit: 0

});

module.exports = pool; //Mysql ão precisa de conect explícito

// npm install mysql2

// POST: Criar carro
async function createCar(carData) {
  const [result] = await pool.execute(
    'INSERT INTO cars (model, year, color, price) VALUES (?, ?, ?, ?)',
    [carData.model, carData.year, carData.color, carData.price]
  );
  return result.insertId;
}

// PUT: Atualizar por ID (parcial)
async function updateCar(id, updates) {
  const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
  const values = [...Object.values(updates), id];
  const [result] = await pool.execute(
    `UPDATE cars SET ${fields} WHERE id = ?`,
    values
  );
  return result.affectedRows > 0;
}

// DELETE: Deletar por ID
async function deleteCar(id) {
  const [result] = await pool.execute('DELETE FROM cars WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { 
  createCar, 
  updateCar, 
  deleteCar 
  // + getCars, getCarById, etc. existentes
};