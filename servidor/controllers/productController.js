const Product = require('../models/Product');

// Crear un nuevo producto (Agregar al stock)
exports.crearProducto = async (req, res) => {
    try {
        const nuevoProducto = new Product(req.body);
        await nuevoProducto.save();
        res.status(201).json({ mensaje: 'Producto agregado al stock', producto: nuevoProducto });
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al guardar el producto' });
    }
};

// Obtener todos los productos (Catálogo)
exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Product.find().sort({ fechaCreacion: -1 });
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al obtener los productos' });
    }
};