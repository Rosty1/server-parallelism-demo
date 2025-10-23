const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// OpenAPI/Swagger setup
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Node.js API Template',
    version: '1.0.0',
    description: 'Swagger documentation for the minimal Express API template.'
  },
  servers: [
    {
      url: `http://localhost:${PORT}`,
      description: 'Local server'
    }
  ]
};

const swaggerOptions = {
  definition: swaggerDefinition,
  // Scan this file for JSDoc comments to build the spec
  apis: [__filename]
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @openapi
 * /:
 *   get:
 *     summary: Health check / greeting
 *     description: Returns a simple greeting to verify the API is running.
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: Hello from your Node.js API!
 */
app.get('/', (req, res) => {
  res.send('Hello from your Node.js API!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
});
