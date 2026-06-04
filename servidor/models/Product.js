const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    modelo: { type: String, required: true, trim: true },
    descripcion: { type: String, required: true },
    tipo: { type: String, required: true }, // Ejemplo: MTB, Paseo, Ruta
    precio: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    imagenes: [{ type: String }], // Array de URLs de las fotos
    fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);