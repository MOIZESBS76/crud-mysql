const express = require('express');
const userRoutes = require('./routes/index');
const logger = require('./middlewares/logger');
const carRoutes = require('./routes/carRoutes'); 

const app = express();

//Middleware que Intercepta o JSON
app.use(express.json());

//Middleware Global
app.use(logger);

//Rotas Users
app.use(userRoutes);

// Rotas Cars
app.use(carRoutes)

module.exports = app;
