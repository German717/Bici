const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware'); // 1. Importar el verificador de tokens

// Ruta PROTEGIDA: Solo usuarios con token válido pueden crear stock
router.post('/', authMiddleware, productController.crearProducto);

// Ruta PÚBLICA: Cualquiera que entre a la web puede ver el catálogo
router.get('/', productController.obtenerProductos);

module.exports = router;