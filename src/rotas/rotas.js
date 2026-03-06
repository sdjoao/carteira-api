const express = require('express')
const rota = express.Router()

const usuarioControlador = require('../controladores/usuarioControlador')
const transacaoControlador = require('../controladores/transacaoControlador')
const { verificarToken } = require('../middlewares/autenticacao')

// rotas para criar e logar
rota.post('/cadastrar', usuarioControlador.cadastrar)
rota.post('/login', usuarioControlador.login)

// rotas para fazer transação
rota.post('/transferir', verificarToken, transacaoControlador.transferir)
rota.post('/depositar', verificarToken, transacaoControlador.depositar)
rota.post('/reverter', verificarToken, transacaoControlador.reverter)

module.exports = rota