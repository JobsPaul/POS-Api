import { Router } from 'express';
import { getAllProducts, getProductById } from '../controllers/product.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// GET /api/products       - Get all products
router.get('/', authenticate, getAllProducts);

// GET /api/products/:id   - Get product by ID
router.get('/:id', authenticate, getProductById);

export default router;
