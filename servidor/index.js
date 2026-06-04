const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const conectarDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes'); // 1. Importar rutas de autenticación

dotenv.config();
conectarDB();

const app = express();

app.use(cors());
app.use(express.json());

// Vincular Rutas
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes); // 2. Activar rutas bajo /api/auth

app.get('/', (req, res) => {
    res.send('API de Bicicletas India funcionando correctamente');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});