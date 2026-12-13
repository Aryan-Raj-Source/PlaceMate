import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { loginController, logoutController, meController, registerController } from './auth.controller.js';
import { loginSchema, registerSchema } from './auth.schemas.js';

export const authRoutes = Router();
authRoutes.post('/register', validateBody(registerSchema), registerController);
authRoutes.post('/login', validateBody(loginSchema), loginController);
authRoutes.get('/me', requireAuth, meController);
authRoutes.post('/logout', requireAuth, logoutController);
