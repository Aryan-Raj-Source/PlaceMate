import cors from 'cors';
import express from 'express';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { authRoutes } from './modules/auth/auth.routes.js';
import { studentRoutes, recruiterRoutes } from './modules/profiles/profile.routes.js';
import { driveRoutes } from './modules/drives/drive.routes.js';
import { applicationRoutes } from './modules/applications/application.routes.js';
import { dashboardRoutes } from './modules/dashboards/dashboard.routes.js';

export function createApp() {
  const app = express();
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

  app.use('/api/auth', authRoutes);
  app.use('/api/students', studentRoutes);
  app.use('/api/recruiters', recruiterRoutes);
  app.use('/api/drives', driveRoutes);
  app.use('/api/applications', applicationRoutes);
  app.use('/api/dashboards', dashboardRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
