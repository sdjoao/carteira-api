const usuarioServico = require('../servicos/usuarioServico')
const prisma = require('../banco/conexao')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function cadastrar(req, res) {
  try {
    const { nome, email, senha } = req.body

    const usuario = await usuarioServico.cadastrar(nome, email, senha)

    res.status(201).json(usuario)

  } catch (erro) {
    res.status(400).json({ erro: erro.message })
  }
}

async function login(req, res) {
  try {
    const { email, senha } = req.body

    const usuario = await prisma.usuario.findUnique({
      where: { email }
    })

    if (!usuario) {
      return res.status(400).json({ erro: "Credenciais inválidas" })
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha)

    if (!senhaValida) {
      return res.status(400).json({ erro: "Credenciais inválidas" })
    }

    const token = jwt.sign(
      { id: usuario.id },
      process.env.SEGREDO_JWT,
      { expiresIn: "1d" }
    )

    res.json({ token })

  } catch (erro) {
    res.status(400).json({ erro: erro.message })
  }
}

module.exports = { cadastrar, login }