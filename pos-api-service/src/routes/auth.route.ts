import { Router } from 'express';
import { login, register } from '../controllers/auth.controller';

const router = Router();

// POST /api/auth/register - User Registration
router.post('/register', register);

// POST /api/auth/login - User Login
router.post('/login', login);

export default router;
