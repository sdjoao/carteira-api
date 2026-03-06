    const prisma = require('../banco/conexao')
    const bcrypt = require('bcrypt')

    async function cadastrar(nome, email, senha){
        const hash = await bcrypt.hash(senha, 10)
        return prisma.usuario.create({
            data: {nome, email, senha: hash}
        })
    }

    module.exports = { cadastrar }