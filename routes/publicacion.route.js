const express = require('express');
const router = express.Router();
const publicacionCtrl = require('../controllers/publicacion.controller');

router.get('/search', publicacionCtrl.searchPublicaciones);
router.get('/', publicacionCtrl.getPublicaciones);
router.post('/', publicacionCtrl.createPublicacion);
router.post('/search', publicacionCtrl.searchPublicaciones);
router.put('/:id', publicacionCtrl.editPublicacion);
router.delete('/:id', publicacionCtrl.deletePublicacion);

module.exports = router;