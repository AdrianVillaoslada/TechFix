import { Router } from 'express';
import {
    register,
    login,
    getProfile
} from '../controllers/auth.controller';

import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Registro de usuarios
router.post('/register', register);

// Inicio de sesión
router.post('/login', login);

// Perfil del usuario autenticado
router.get('/profile', authenticate, getProfile);

export default router;