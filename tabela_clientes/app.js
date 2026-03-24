// ============================================================
// APP.JS - Arquivo Principal da Aplicação (SQLite)
// ============================================================

// Importar o Express
const express = require('express');
const app = express();
const PORT = 3000;

// ============================================================
// MIDDLEWARES
// ============================================================

// Middleware para processar JSON no body das requisições
app.use(express.json());

// ============================================================
// IMPORTAR ROTAS
// ============================================================

// Importar as rotas de clientes
const clienteRoutes = require('./src/routes/clienteRoutes');

// ============================================================
// REGISTRAR ROTAS
// ============================================================

// Todas as rotas de clientes ficarão disponíveis em /clientes
app.use('/cliente', clienteRoutes);

// ============================================================
// ROTA RAIZ (Boas-vindas)
// ============================================================

app.get('/cliente', (req, res) => {
  res.json({ 
    mensagem: 'API de Clientes com SQLite - Bem-vindo!',
    versao: '2.0',
    banco: 'SQLite',
    rotas_disponiveis: {
      listar_todos: 'GET /cliente',
      buscar_por_id: 'GET /cliente/:id',
      buscar_por_endereco: 'GET /cliente/endereco/:endereco',
      criar: 'POST /cliente',
      atualizar: 'PUT /cliente/:id',
      deletar: 'DELETE /cliente/:id'
    }
  });
});

// ============================================================
// INICIAR O SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco de Dados: SQLite`);
  console.log(`📂 Arquivo do banco: database.db`);
  console.log('='.repeat(50));
  console.log('📋 Rotas disponíveis:');
  console.log(`GET  http://localhost:${PORT}/cliente`);
  console.log(`GET  http://localhost:${PORT}/cliente/:id`);
  console.log(`GET  http://localhost:${PORT}/cliente/endereco/:endereco`);
  console.log(`POST http://localhost:${PORT}/cliente`);
  console.log(`PUT  http://localhost:${PORT}/cliente/:id`);
  console.log(`DELETE http://localhost:${PORT}/cliente/:id`);
  console.log('='.repeat(50));
});