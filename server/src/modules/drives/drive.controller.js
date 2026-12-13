import { asyncHandler } from '../../middleware/asyncHandler.js';
import { StudentProfile } from '../../models/StudentProfile.js';
import { checkEligibility } from './eligibility.js';
import * as service from './drive.service.js';

export const list = asyncHandler(async (req, res) => res.json({ drives: await service.listDrives(req.user) }));
export const get = asyncHandler(async (req, res) => {
  const drive = await service.getDrive(req.params.id);
  await service.assertCanViewDrive(drive, req.user);
  res.json({ drive });
});
export const create = asyncHandler(async (req, res) => res.status(201).json({ drive: await service.createDrive(req.user._id, req.validatedBody) }));
export const update = asyncHandler(async (req, res) => res.json({ drive: await service.updateDrive(req.params.id, req.user, req.validatedBody) }));
export const remove = asyncHandler(async (req, res) => {
  await service.deleteDrive(req.params.id, req.user);
  res.status(204).end();
});
export const eligibility = asyncHandler(async (req, res) => {
  const [student, drive] = await Promise.all([
    StudentProfile.findOne({ userId: req.user._id }),
    service.getDrive(req.params.id),
  ]);
  if (!student) return res.status(400).json({ message: 'Complete your student profile first' });
  await service.assertCanViewDrive(drive, req.user);
  return res.json({ ...checkEligibility(student, drive) });
});
