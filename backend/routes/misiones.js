const express        = require('express');
const router         = express.Router();
const ctrl           = require('../controllers/misionesController');
const verificarToken = require('../middlewares/authMiddleware');

// Rutas públicas (solo lectura)
router.get('/',              ctrl.getAll);
router.get('/estado/:estado', ctrl.getByEstado);  // Endpoint extra — va ANTES de /:id
router.get('/:id',           ctrl.getById);

// Rutas protegidas (requieren token JWT)
router.post('/',      verificarToken, ctrl.create);
router.put('/:id',    verificarToken, ctrl.update);
router.delete('/:id', verificarToken, ctrl.delete);

module.exports = router;
