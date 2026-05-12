import jwt from 'jsonwebtoken';

/**
 * Middleware para verificar si el usuario tiene un token válido
 */
export const verificarToken = (req, res, next) => {
    try {
        // 1. Obtener el encabezado de autorización (Authorization: Bearer <token>) [cite: 71, 73]
        const authHeader = req.headers['authorization'];

        // 2. Revisar si el encabezado existe y empieza con "Bearer " [cite: 73, 134]
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                error: "Acceso denegado. Se requiere un token en formato Bearer."
            });
        }

        // 3. Limpiar el texto para quedarnos solo con la cadena del token [cite: 136]
        const token = authHeader.split(' ')[1];

        // 4. Validar el token con la clave secreta del .env [cite: 126, 137]
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Guardar los datos del usuario en el objeto 'req' para usarlo después [cite: 36]
        req.user = payload;

        // 6. ¡Todo legal! Permitir que pase a la siguiente función [cite: 143]
        next();
    } catch (error) {
        // Si el token expiró o fue manipulado, devolvemos error 401 (No autorizado) [cite: 142, 145]
        return res.status(401).json({
            error: "Token inválido, manipulado o expirado"
        });
    }
};