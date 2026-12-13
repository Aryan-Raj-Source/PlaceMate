import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { apply, forDrive, mine, updateStatus } from './application.controller.js';
import { applicationStatusSchema } from './application.schemas.js';

export const applicationRoutes = Router();
applicationRoutes.use(requireAuth);
applicationRoutes.get('/me', requireRole('student'), mine);
applicationRoutes.post('/drives/:driveId', requireRole('student'), apply);
applicationRoutes.get('/drives/:driveId', requireRole('recruiter', 'placement_officer'), forDrive);
applicationRoutes.patch('/:id/status', requireRole('recruiter', 'placement_officer'), validateBody(applicationStatusSchema), updateStatus);
