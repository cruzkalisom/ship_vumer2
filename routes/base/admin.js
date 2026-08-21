const router = require('express').Router()

router.get('/auth', (req, res) => {
    res.render('base/auth')
})

router.get('/', (req, res) => {
    res.render('base/admin')
})

module.exports = router