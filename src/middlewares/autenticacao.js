const jwt = require('jsonwebtoken')

function verificarToken(req, res, next){
    const token = req.headers.authorization?.split(' ')[1]
    if(!token) return res.status(401).json({erro: "Não autenticado."})
    
    try {
        const dados = jwt.verify(token, process.env.SEGREDO_JWT)
        req.usuario = dados
        next()
    } catch{
        res.status(401).json({erro: "Não autenticado."})
    }
}

module.exports = { verificarToken }