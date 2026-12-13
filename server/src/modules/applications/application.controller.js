import { asyncHandler } from '../../middleware/asyncHandler.js';
import * as service from './application.service.js';

export const apply = asyncHandler(async (req, res) => res.status(201).json({ application: await service.apply(req.user._id, req.params.driveId) }));
export const mine = asyncHandler(async (req, res) => res.json({ applications: await service.listMyApplications(req.user._id) }));
export const forDrive = asyncHandler(async (req, res) => res.json({ applications: await service.listDriveApplications(req.user, req.params.driveId) }));
export const updateStatus = asyncHandler(async (req, res) => res.json({ application: await service.updateStatus(req.user, req.params.id, req.validatedBody.status) }));
