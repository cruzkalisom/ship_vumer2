const db = require('../db')

function powerOn(ship_id){
    const sql = 'UPDATE fans SET activated = 1 WHERE ship_id = ?'
    
    db.query(sql, [ship_id], (err) => {
        if(err){
            console.error('Erro ao ativar sistema de resfriamento')
            return console.error(err.message)
        }
    })
}

function powerOff(ship_id){
    const sql = 'UPDATE fans SET activated = 0 WHERE ship_id = ?'
    
    db.query(sql, [ship_id], (err) => {
        if(err){
            console.error('Erro ao desativar sistema de resfriamento')
            return console.error(err.message)
        }
    })
}

module.exports = {
    powerOn: powerOn,
    powerOff: powerOff
}