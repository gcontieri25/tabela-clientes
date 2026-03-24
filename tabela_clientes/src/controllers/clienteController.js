// Importar as funções do Model
const ClienteModel = require('../models/clienteModel');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /clientes
// ============================================================
async function listarTodos(req, res) {
  try {
    const cliente = await ClienteModel.listarTodos();
    res.status(200).json(cliente);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar clientes',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /clientes/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }

    const cliente = await ClienteModel.buscarPorId(id);

    if (cliente) {
      res.status(200).json(cliente);
    } else {
      res.status(404).json({
        mensagem: `Cliente ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /clientes
// ============================================================
async function criar(req, res) {
  try {
    const { nome, email, cpf, telefone, endereco} = req.body;

    if (!nome || !email || cpf || !telefone || !endereco) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }

    const novoCliente = await ClienteModel.criar({
      nome,
      email,
      cpf,
      telefone,
      endereco
    });

    res.status(201).json(novoCliente);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /clientes/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome, email, cpf, telefone, endereco } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }

    if (!nome || !email || cpf || !telefone || !endereco) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }

    const clienteAtualizado = await ClienteModel.atualizar(id, {
      nome,
      email,
      cpf,
      telefone,
      endereco
    });

    if (clienteAtualizado) {
      res.status(200).json(clienteAtualizado);
    } else {
      res.status(404).json({
        mensagem: `Cliente ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /clientes/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }

    const deletado = await ClienteModel.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `Cliente ${id} removido com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `Cliente ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorEndereco (ASSÍNCRONA)
// ROTA: GET /clientes/endereco/:endereco
// ============================================================
async function buscarPorEndereco(req, res) {
  try {
    const { endereco } = req.params;
    const cliente = await ClienteModel.buscarPorEndereco(endereco);
    res.status(200).json(clientes);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar clientes por endereço',
      erro: erro.message
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorEndereco
};