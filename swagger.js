import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'API de Recursos y Reservas UPTC', // Le puse un título acorde a tu proyecto
        version: '1.0.0',
        description: 'Documentación de la API generada con Swagger y JSDoc',
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Servidor Local de Desarrollo'
        }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
        },
    },
    security: [
        {
            bearerAuth: [],
        },
    ],
};

const options = {
    swaggerDefinition,
    // AQUÍ ESTÁ LA MAGIA: Le decimos que busque en tus archivos .mjs
    apis: ['./routes/*.mjs', './index.js'],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;