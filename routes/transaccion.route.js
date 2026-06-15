const express = require('express');
const router = express.Router();
const transaccionCtrl = require('../controllers/transaccion.controller');

router.get('/', transaccionCtrl.getTransacciones);
router.get('/email/:email', transaccionCtrl.getByEmail);
router.get('/:idiomaOrigen/:idiomaDestino', transaccionCtrl.getByOrigenDestino);
router.post('/', transaccionCtrl.createTransaccion);

module.exports = router;