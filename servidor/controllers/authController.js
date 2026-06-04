const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registro de Usuario
exports.registrarUsuario = async (req, res) => {
    const { nombre, email, password } = req.body;

    try {
        // 1. Verificar si el usuario ya existe
        let usuario = await User.findOne({ email });
        if (usuario) {
            return res.status(400).json({ error: 'El correo electrónico ya está registrado' });
        }

        // 2. Crear la instancia del nuevo usuario
        usuario = new User({ nombre, email, password });

        // 3. Encriptar la contraseña (Hashing)
        const salt = await bcrypt.genSalt(10);
        usuario.password = await bcrypt.hash(password, salt);

        // 4. Guardar en la base de datos
        await usuario.save();

        // 5. Generar el Token JWT
        const payload = { usuario: { id: usuario.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '4h' });

        res.status(201).json({ mensaje: 'Usuario registrado con éxito', token, usuario: { nombre, email } });
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al registrar el usuario' });
    }
};

// Inicio de Sesión (Login)
exports.loginUsuario = async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Verificar si el usuario existe
        const usuario = await User.findOne({ email });
        if (!usuario) {
            return res.status(400).json({ error: 'Credenciales incorrectas' });
        }

        // 2. Comparar la contraseña ingresada con la encriptada en la BD
        const esCorrecto = await bcrypt.compare(password, usuario.password);
        if (!esCorrecto) {
            return res.status(400).json({ error: 'Credenciales incorrectas' });
        }

        // 3. Generar y firmar el Token JWT si todo está bien
        const payload = { usuario: { id: usuario.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '4h' });

        res.json({ 
            mensaje: 'Inicio de sesión exitoso', 
            token, 
            usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email } 
        });
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al iniciar sesión' });
    }
};