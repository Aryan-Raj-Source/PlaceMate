import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { create, eligibility, get, list, remove, update } from './drive.controller.js';
import { createDriveSchema, updateDriveSchema } from './drive.schemas.js';

export const driveRoutes = Router();
driveRoutes.use(requireAuth);
driveRoutes.get('/', list);
driveRoutes.post('/', requireRole('recruiter'), validateBody(createDriveSchema), create);
driveRoutes.get('/:id/eligibility', requireRole('student'), eligibility);
driveRoutes.get('/:id', get);
driveRoutes.patch('/:id', requireRole('recruiter', 'placement_officer'), validateBody(updateDriveSchema), update);
driveRoutes.delete('/:id', requireRole('recruiter', 'placement_officer'), remove);
