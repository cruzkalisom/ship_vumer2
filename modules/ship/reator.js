const db = require('../db')

function powerOn(ship_id){
    const sql = 'UPDATE reactor SET activated = 1 WHERE ship_id = ?'

    db.query(sql, [ship_id], (err) => {
        if(err){
            console.error('Erro ao ligar reator')
            console.error(err.message)
            return
        }

        console.log('Reator ligado')
    })
}

function powerOff(ship_id){
    const sql = 'UPDATE reactor SET activated = 0 WHERE ship_id = ?'

    db.query(sql, [ship_id], (err) => {
        if(err){
            console.error('Erro ao desligar reator')
            console.error(err.message)
            return
        }

        console.log('Reator desligado')
    })
}

function checkReactor(){
    const sql = 'SELECT * FROM reactor'
    const sql2 = 'UPDATE reactor SET energy = energy + ?, warm = warm + 1 WHERE id = ?'
    const sql3 = 'UPDATE reactor SET warm = warm + ? WHERE id = ?'
    const sql4 = 'UPDATE reactor SET energy = energy - 1 WHERE id = ?'
    const sql5 = 'UPDATE reactor SET warm = warm - 1 WHERE id = ?'
    const sql6 = 'UPDATE reactor SET activated = 0 WHERE id = ?'

    db.query(sql, (err, result) => {
        if(err){
            console.error('Erro ao fazer leitura de informações dos reatores das naves')
            console.error(err.message)
            return
        }

        const reactorsShips = result

        reactorsShips.forEach((reactor) => {
            if(reactor.activated == 1){
                if(reactor.energy < reactor.max_energy){
                    db.query(sql2, [reactor.power, reactor.id], (err) => {
                        if(err){
                            console.error('Erro ao gerar energia no reator ' + reactor.id)
                            console.error(err.message)
                            return
                        }

                        console.log(`Reator ${reactor.id} gerando energia`)
                    })
                }

                if(reactor.energy >= reactor.max_energy){
                    db.query(sql3, [reactor.id, reactor.power], (err) => {
                        if(err){
                            console.error('Erro ao aquecer reator ' + reactor.id)
                            console.error(err.message)
                            return
                        }

                        console.log(`Reator ${reactor.id} aquecendo`)
                    })
                }
            }

            if(reactor.activated == 0){
                if(reactor.energy > 0){
                    db.query(sql4, [reactor.id], (err) => {
                        if(err){
                            console.error('Erro ao descarregar gerador ' + reactor.id)
                            console.error(err.message)
                            return
                        }

                        console.log(`Reator ${reactor.id} descarregando`)
                    })
                }

                if(reactor.warm > 0){
                    db.query(sql5, [reactor.id], (err) => {
                        if(err){
                            console.error('Erro ao resfriar reator ' + reactor.id)
                            console.error(err.message)
                            return
                        }

                        console.log(`Reator ${reactor.id} resfriando`)
                    })
                }
            }

            if(reactor.warm >= 80 && reactor.warm < 90){
                console.log(`Reator ${reactor.id} superaquecendo`)
            }

            if(reactor.warm >= 90){
                console.log(`Reator ${reactor.id} em alerta crítico que superaquecimento. Desligue-o imediatamente`)
            }

            if(reactor.warm >= 100){
                db.query(sql6, [reactor.id], (err) => {
                    if(err){
                        console.error(`Erro ao desligar reator ${reactor.id}`)
                        console.error(err.message)
                    }

                    console.log(`Reator ${reactor.id} desligado por superaquecimento`)
                })
            }
        })
    })
}

module.exports = {
    powerOn: powerOn,
    powerOff: powerOff,
    checkReactor: checkReactor
}