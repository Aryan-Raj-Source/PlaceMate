import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { getRecruiter, getStudent, patchRecruiter, patchStudent } from './profile.controller.js';
import { recruiterProfileSchema, studentProfileSchema } from './profile.schemas.js';

export const studentRoutes = Router();
studentRoutes.use(requireAuth, requireRole('student'));
studentRoutes.get('/me', getStudent);
studentRoutes.patch('/me', validateBody(studentProfileSchema), patchStudent);

export const recruiterRoutes = Router();
recruiterRoutes.use(requireAuth, requireRole('recruiter'));
recruiterRoutes.get('/me', getRecruiter);
recruiterRoutes.patch('/me', validateBody(recruiterProfileSchema), patchRecruiter);
