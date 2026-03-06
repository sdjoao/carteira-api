const transacaoServico = require('../servicos/transacaoServico')

async function transferir(req, res) {
  try {
    const { destinatarioId, valor } = req.body
    const remetenteId = req.usuario.id

    const resultado = await transacaoServico.transferir(
      remetenteId,
      destinatarioId,
      valor
    )

    res.json(resultado)

  } catch (erro) {
    res.status(400).json({ erro: erro.message })
  }
}

async function depositar(req, res) {
  try {
    const { valor } = req.body
    const usuarioId = req.usuario.id

    const resultado = await transacaoServico.depositar(usuarioId, valor)

    res.json(resultado)

  } catch (erro) {
    res.status(400).json({ erro: erro.message })
  }
}

async function reverter(req, res) {
  try {
    const { transacaoId } = req.body

    const resultado = await transacaoServico.reverter(transacaoId)

    res.json(resultado)

  } catch (erro) {
    res.status(400).json({ erro: erro.message })
  }
}

module.exports = { transferir, depositar, reverter }