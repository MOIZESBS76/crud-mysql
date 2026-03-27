const app = require('./src/app');
const connectmongo = require("./src/config/mongo");

const PORT = 3000;

async function startServer() {
   // await connectmongo(); // (não precisa pro MySQL CRUD) 

    // rotas cars funcionamento do CRUD
    app.use('/api', require('./src/routes/carRoutes'));

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta: ${PORT}`);
    });
}

startServer();