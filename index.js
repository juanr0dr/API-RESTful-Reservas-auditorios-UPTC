import 'dotenv/config';
import express from "express";
import routes_recurso from "./routes/routes-recurso.mjs";
import routes_reserva from "./routes/routes-reserva.mjs";
import swaggerUI from 'swagger-ui-express';
import swaggerSpec from './swagger.js';
import jwt from 'jsonwebtoken';


const APP = new express();

import './drivers/connect-db.mjs';

APP.use(express.json());
APP.use(express.urlencoded({ extended: false }));

// Configurar EJS para la Interfaz Gráfica de Usuario
APP.set('view engine', 'ejs');

// middleware de rutas
APP.use("/recursos", routes_recurso);
APP.use("/reservas", routes_reserva);

//Interfaz gráfica de usuario para mostrar los recursos y reservas
// --- RUTAS DE LA INTERFAZ GRÁFICA (VISTAS EJS) ---

// Mostrar el menú principal
APP.get('/', (req, res) => {
    res.render('index'); // Renderiza views/index.ejs
});

// Mostrar la vista de recursos
APP.get('/vista-recursos', (req, res) => {
    res.render('recursos'); // Renderizará views/recursos.ejs (lo haremos en breve)
});

// Mostrar la vista de reservas
APP.get('/vista-reservas', (req, res) => {
    res.render('reservas'); // Renderizará views/reservas.ejs (lo haremos en breve)
});

// Ruta para la documentación de Swagger
APP.use('/docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));
/**
 * @swagger
 * /login:
 *   post:
 *     summary: Generar un Token (Login Simulado)
 *     description: Envía un ID y un nombre para recibir un JWT que te permitirá acceder a rutas protegidas.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 example: "12345"
 *               nombre:
 *                 type: string
 *                 example: "TuNombre"
 *     responses:
 *       200:
 *         description: Token generado con éxito.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Token generado exitosamente
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 */
// Ruta para generar un token (Login simulado)
APP.post('/login', (req, res) => {
    const { id, nombre } = req.body;

    // Creamos el token con una duración de 1 hora
    const token = jwt.sign(
        { id, nombre },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.json({
        mensaje: "Autenticación exitosa",
        token: token
    });
});

// mensaje de que el servidor comenzó a correr
APP.listen(3000, () => {
    console.log("Servidor corriendo en el puerto 3000 - API UPTC");
});