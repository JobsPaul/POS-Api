import express from 'express';
import productRouter from './routes/product.route';
import authRouter from './routes/auth.route';
import { getConnection } from './config/database';

const app = express();
const PORT = process.env.PORT ?? 8000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/products', productRouter);
app.use('/api/auth', authRouter);

// Health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// OpenAPI spec
app.get('/openapi.json', (_req, res) => {
    res.json({
        openapi: '3.0.0',
        info: {
            title: 'POS API Service',
            version: '1.0.0',
            description: 'REST API for POS System',
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        paths: {
            '/api/auth/login': {
                post: {
                    summary: 'User Login',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        username: { type: 'string' },
                                        password: { type: 'string' },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        '200': { description: 'Login successful (returns JWT)' },
                        '401': { description: 'Invalid credentials' },
                    },
                },
            },
            '/api/auth/register': {
                post: {
                    summary: 'User Registration',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        username: { type: 'string' },
                                        email: { type: 'string' },
                                        password: { type: 'string' },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        '201': { description: 'User registered successfully' },
                        '400': { description: 'Bad request (missing fields)' },
                        '409': { description: 'Conflict (username already exists)' },
                    },
                },
            },
            '/health': {
                get: {
                    summary: 'Health Check',
                    responses: {
                        '200': { description: 'Server is running' },
                    },
                },
            },
            '/api/products': {
                get: {
                    summary: 'Get all products',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        '200': { description: 'List of products' },
                        '401': { description: 'Unauthorized' },
                    },
                },
            },
            '/api/products/{id}': {
                get: {
                    summary: 'Get product by ID',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            name: 'id',
                            in: 'path',
                            required: true,
                            schema: { type: 'integer' },
                        },
                    ],
                    responses: {
                        '200': { description: 'Product found' },
                        '401': { description: 'Unauthorized' },
                        '404': { description: 'Product not found' },
                    },
                },
            },
        },
    });
});

// Scalar API Reference UI (via CDN - no package required)
app.get('/api-docs', (_req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>POS API Docs</title>
  </head>
  <body>
    <script
      id="api-reference"
      data-url="/openapi.json"
      src="https://cdn.jsdelivr.net/npm/@scalar/api-reference">
    </script>
  </body>
</html>`);
});

// Start server
app.listen(PORT, async () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
    console.log(`📄 API Docs: http://localhost:${PORT}/api-docs`);
    // Test DB connection on startup
    try {
        await getConnection();
        console.log('✅ Database connected successfully');
    } catch (err: any) {
        console.error('❌ Database connection failed:', err.message);
    }
});

export default app;
