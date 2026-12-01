const reactor = require('../../modules/ship/reator')
const fans = require('../../modules/ship/fans')

/*setInterval(() => {  
        reactor.checkReactor
    }, 
    500
)*/

setInterval(() => {
    reactor.checkReactor()
}, 1000)

fans.powerOn(0)

reactor.powerOn(0)