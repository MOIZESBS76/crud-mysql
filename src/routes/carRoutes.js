const express = require('express');
const router = express.Router();
const carsController = require('../controllers/carsController'); 

// GET: Listar todos
router.get('/cars', carsController.listCars);

// GET: Por ID
router.get('/cars/:id', carsController.getCar);

// POST: Criar
router.post('/cars', carsController.createCar);

// PUT: Atualizar por ID
router.put('/cars/:id', carsController.updateCar);

// DELETE: Deletar por ID
router.delete('/cars/:id', carsController.deleteCar);

module.exports = router;