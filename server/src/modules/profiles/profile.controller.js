import { asyncHandler } from '../../middleware/asyncHandler.js';
import * as service from './profile.service.js';

export const getStudent = asyncHandler(async (req, res) => res.json({ profile: await service.getStudentProfile(req.user._id) }));
export const patchStudent = asyncHandler(async (req, res) => res.json({ profile: await service.updateStudentProfile(req.user._id, req.validatedBody) }));
export const getRecruiter = asyncHandler(async (req, res) => res.json({ profile: await service.getRecruiterProfile(req.user._id) }));
export const patchRecruiter = asyncHandler(async (req, res) => res.json({ profile: await service.updateRecruiterProfile(req.user._id, req.validatedBody) }));
