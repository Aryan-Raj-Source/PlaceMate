import { asyncHandler } from '../../middleware/asyncHandler.js';
import { getDashboard } from './dashboard.service.js';

export const dashboard = asyncHandler(async (req, res) => res.json({ dashboard: await getDashboard(req.user) }));
