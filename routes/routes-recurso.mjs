import { verificarToken } from '../middleware-auth.mjs';
import express from "express";
import { crearRecurso, obtenerRecursos, obtenerRecursoPorId } from "../controllers/controll-recurso.mjs";

const router = express.Router();

/**
 * @swagger
 * /recursos:
 *   get:
 *     summary: Obtiene todos los recursos
 *     description: Retorna una lista de todos los recursos (auditorios/espacios) registrados en la base de datos.
 *     responses:
 *       200:
 *         description: Respuesta exitosa. Lista de recursos obtenida.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: ID autogenerado por MongoDB
 *                     example: 60d21b4667d0d8992e610c85
 *                   nombre:
 *                     type: string
 *                     description: Nombre del auditorio o espacio
 *                     example: Auditorio Central
 *                   capacidad:
 *                     type: integer
 *                     description: Capacidad máxima de personas
 *                     example: 150
 *                   ubicacion:
 *                     type: string
 *                     description: Ubicación física del recurso
 *                     example: Edificio de Ingeniería, Piso 1
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: Fecha y hora de creación automática
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     description: Fecha y hora de la última actualización
 */
router.get("/", verificarToken, obtenerRecursos);
// Ruta para obtener todos los recursos (GET http://localhost:3000/recursos)
router.get("/", verificarToken, obtenerRecursos);

// Ruta para obtener un recurso por ID (GET http://localhost:3000/recursos/12345...) 

/**
 * @swagger
 * /recursos/{id}:
 *   get:
 *     summary: Recuperar un recurso por ID
 *     description: Realiza una búsqueda de un auditorio o espacio específico utilizando su ID de MongoDB.
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID del recurso para recuperar el objeto
 *     responses:
 *       200:
 *         description: Recurso encontrado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 60d21b4667d0d8992e610c85
 *                 nombre:
 *                   type: string
 *                   example: Auditorio Central
 *                 capacidad:
 *                   type: integer
 *                   example: 150
 *                 ubicacion:
 *                   type: string
 *                   example: Edificio de Ingeniería, Piso 1
 *       404:
 *         description: Recurso NO ENCONTRADO.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Recurso no encontrado
 */
router.get("/:id", obtenerRecursoPorId);
// Ruta para obtener un recurso por ID (GET http://localhost:3000/recursos/12345...)
router.get("/:id", obtenerRecursoPorId);
/**
 * @swagger
 * /recursos:
 *   post:
 *     summary: Crea un nuevo recurso
 *     description: Inserta un nuevo auditorio o espacio en la base de datos.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 description: Nombre del auditorio o espacio
 *                 example: Auditorio Central
 *               capacidad:
 *                 type: integer
 *                 description: Capacidad máxima de personas
 *                 example: 150
 *               ubicacion:
 *                 type: string
 *                 description: Ubicación física del recurso
 *                 example: Edificio de Ingeniería, Piso 1
 *     responses:
 *       201:
 *         description: Recurso creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 60d21b4667d0d8992e610c85
 *                 nombre:
 *                   type: string
 *                   example: Auditorio Central
 *                 capacidad:
 *                   type: integer
 *                   example: 150
 *                 ubicacion:
 *                   type: string
 *                   example: Edificio de Ingeniería, Piso 1
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                 updatedAt:
 *                   type: string
 *                   format: date-time
 */
router.post("/", crearRecurso);
// Ruta para crear un recurso (POST http://localhost:3000/recursos)
router.post("/", crearRecurso);

export default router;