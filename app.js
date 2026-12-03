
const express = require('express');
const path = require('path');
const router = require('./router');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rotas da API
app.use('/api', router);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
