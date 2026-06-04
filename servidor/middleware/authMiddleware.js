const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // Leer el token del header (x-auth-token)
    const token = req.header('x-auth-token');

    // Verificar si no hay token
    if (!token) {
        return res.status(401).json({ error: 'No hay token, permiso denegado' });
    }

    // Validar el token
    try {
        const cifrado = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = cifrado.usuario; // Añade el id del usuario al request
        next(); // Pasa al siguiente controlador
    } catch (error) {
        res.status(401).json({ error: 'Token no válido' });
    }
};