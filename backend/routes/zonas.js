const express        = require('express');
const router         = express.Router();
const ctrl           = require('../controllers/zonasController');
const verificarToken = require('../middlewares/authMiddleware');

// Rutas públicas (solo lectura, no requieren token)
router.get('/',               ctrl.getAll);
router.get('/riesgo/:nivel',  ctrl.getByNivelRiesgo);  // Endpoint extra
router.get('/:id',            ctrl.getById);

// Rutas protegidas (requieren token JWT en el header)
router.post('/',      verificarToken, ctrl.create);
router.put('/:id',    verificarToken, ctrl.update);
router.delete('/:id', verificarToken, ctrl.delete);

module.exports = router;