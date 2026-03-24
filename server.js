const express = require('express');
const app = express();

// Middleware para parsear JSON no body das requisições
app.use(express.json());

// Importa as rotas de personagens
const charactersRouter = require('./routes/characters');

// Registra as rotas com prefixo /api/characters
app.use('/api/characters', charactersRouter);

// Rota raiz — confirma que a API está no ar
app.get('/', (req, res) => {
  res.json({
    message: 'API de Game of Thrones 🐉',
    version: '1.0.0',
    endpoints: {
      listar: 'GET /api/characters',
      buscarPorId: 'GET /api/characters/:id',
      buscarPorCasa: 'GET /api/characters?casa=Stark',
      criar: 'POST /api/characters',
      atualizar: 'PUT /api/characters/:id',
      deletar: 'DELETE /api/characters/:id',
    },
  });
});

// Tratamento de rotas inexistentes (404)
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

// Tratamento global de erros (500)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ erro: 'Erro interno no servidor.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
