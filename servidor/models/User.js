const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    historialCompras: [{
        idOperacion: { type: String }, 
        productos: [{
            productoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            cantidad: { type: Number },
            precioUnitario: { type: Number }
        }],
        total: { type: Number },
        fecha: { type: Date, default: Date.now },
        estado: { type: String, default: 'pendiente' }
    }],
    fechaRegistro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);