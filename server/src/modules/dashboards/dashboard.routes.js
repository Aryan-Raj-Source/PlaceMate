import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { dashboard } from './dashboard.controller.js';

export const dashboardRoutes = Router();
dashboardRoutes.get('/me', requireAuth, dashboard);
