const prisma = require('../banco/conexao')

async function transferir(identificadorRemetente, identificadorDestinatario, valor){
    if(valor <= 0){
        throw new Error('Valor inválido')
    }

    const remetente = await prisma.usuario.findUnique({
        where: { id: identificadorRemetente}
    })

    if(!remetente){
        throw new Error('Erro na transação, remetente não encontrado.')
    }

    if(remetente.saldo < valor){
        throw new Error('Saldo insuficiente para complementar a transação.')
    }

    const destinatario = await prisma.usuario.findUnique({
        where: { id: identificadorDestinatario}
    })

    if(!destinatario){
        throw new Error('Erro na transação, destinatário não encontrado.')
    }

    return prisma.$transaction(async (transacao) => {
         await transacao.usuario.update({
            where: { id: identificadorRemetente},
            data: { saldo: remetente.saldo - valor}
         })

         await transacao.usuario.update({
            where: { id: identificadorDestinatario},
            data: { saldo: destinatario.saldo + valor}
         })

         return transacao.transacao.create({
            data: {
                valor,
                tipo: "transferencia",
                identificadorRemetente,
                identificadorDestinatario
            }
         })
    })
}

async function reverter(identificadorTransacao){
    const transacao = await prisma.transacao.findUnique({
        where: { id: identificadorTransacao}
    })

    if(!transacao){
        throw new Error('Transação não encontrada')
    }

    if(transacao.revertida){
        throw new Error('Transação já foi revertida')
    }

    return prisma.$transaction(async (transacao) => {
        if(transacao === 'transferencia'){
            await transacao.usuario.update({
                where: { id: transacao.identificadorRemetente },
                data: { saldo: { increment: transacao.valor }}
            })

            await transacao.usuario.update({
                where: { id: transacao.identificadorDestinatario },
                data: { saldo: { decrement: transacao.valor }}
            })
        }
        else if(transacao === 'deposito'){
            await transacao.usuario.update({
                where: { id: identificadorDestinatario },
                data: { saldo: { decrement: transacao.valor }}
            })
        }

        return transacao.transacao.update({
            where: { id: identificadorTransacao },
            data: { revertida: true }
        })
    })
}

async function depositar(identificadorUsuario, valor){
    if(valor < 0){
        throw new Error('Valor inválido')
    }

    const usuario = await prisma.usuario.findUnique({
        where: { id: identificadorUsuario }
    })

    if(!usuario){
        throw new Error('Usuário não encontrado')
    }

    return prisma.$transaction(async (transacao) => {
        await transacao.usuario.update({
            where: { id: identificadorUsuario },
            data: { saldo: usuario.saldo + valor}
        })

        return transacao.transacao.create({
            data: {
                valor, 
                tipo: "deposito",
                identificadorDestinatario: identificadorUsuario
            }
        })
    })
}

module.exports = { transferir, depositar, reverter}