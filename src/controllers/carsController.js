const carRepository = require("../repositories/carRepository");

//Listar
async function listCars(req, res) {
    const cars = await carRepository.getALLCars();
    res.json(cars);
}

// Buscar por id
async function getCar(req, res) {
    const car = await carRepository.getCarByID(req.params.id);

    if (!car) {
        return res.status(404).json({ erro: "Carro não encontrado"});
    }
    res.json(car);
}

// POST: Criar carro (modelo/marca/ano)
async function createCar(req, res) {
    try {
        const { modelo, marca, ano } = req.body;
        if (!modelo || !marca || ano == null || ano < 1886 || ano > new Date().getFullYear()) {
            return res.status(400).json({ erro: 'Campos obrigatórios: modelo (string), marca (string), ano (número válido 1886-atual)' });
        }
        const id = await carRepository.createCar({ modelo, marca, ano });
        res.status(201).json({ id, modelo, marca, ano });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
}

// PUT: Atualizar carro por ID 
async function updateCar(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido' });
        }
        const updates = req.body;
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ erro: 'Envie campos para atualizar (ex: {"marca": "Fiat"})' });
        }
        const success = await carRepository.updateCar(id, updates);
        if (!success) {
            return res.status(404).json({ erro: 'Carro não encontrado' });
        }
        res.json({ mensagem: 'Atualizado com sucesso' });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
}

// DELETE: Deletar carro por ID
async function deleteCar(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido' });
        }
        const success = await carRepository.deleteCar(id);
        if (!success) {
            return res.status(404).json({ erro: 'Carro não encontrado' });
        }
        res.json({ mensagem: 'Deletado com sucesso' });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
}

module.exports = {
    listCars,
    getCar,
    createCar,
    updateCar,
    deleteCar
};