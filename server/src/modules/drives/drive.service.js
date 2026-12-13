import mongoose from 'mongoose';
import { JobDrive } from '../../models/JobDrive.js';
import { RecruiterProfile } from '../../models/RecruiterProfile.js';
import { httpError } from '../../middleware/asyncHandler.js';

function parseId(id) {
  if (!mongoose.isValidObjectId(id)) throw httpError(400, 'Invalid resource identifier');
  return id;
}

export async function listDrives(user) {
  if (user.role === 'recruiter') return JobDrive.find({ recruiterId: user._id }).sort({ createdAt: -1 });
  return JobDrive.find({ status: 'open', applicationDeadline: { $gte: new Date() } }).sort({ applicationDeadline: 1 });
}

export async function getDrive(id) {
  const drive = await JobDrive.findById(parseId(id));
  if (!drive) throw httpError(404, 'Drive not found');
  return drive;
}

export async function createDrive(userId, input) {
  const profile = await RecruiterProfile.findOne({ userId });
  if (!profile) throw httpError(400, 'Complete your recruiter profile before creating a drive');
  return JobDrive.create({ ...input, recruiterId: userId, companyName: profile.companyName });
}

async function getOwnedDrive(id, user, { officerMayManage = true } = {}) {
  const drive = await JobDrive.findById(parseId(id));
  if (!drive) throw httpError(404, 'Drive not found');
  const isOwner = drive.recruiterId.equals(user._id);
  if (!isOwner && !(officerMayManage && user.role === 'placement_officer')) throw httpError(403, 'You cannot manage this drive');
  return drive;
}

export async function updateDrive(id, user, changes) {
  const drive = await getOwnedDrive(id, user);
  Object.assign(drive, changes);
  if (changes.applicationDeadline && changes.applicationOpensAt && changes.applicationOpensAt >= changes.applicationDeadline) {
    throw httpError(400, 'Deadline must be after the application opening date');
  }
  if (user.role === 'recruiter' && changes.status === 'open' && !drive.companyName) throw httpError(400, 'Recruiter company profile is required');
  return drive.save();
}

export async function deleteDrive(id, user) {
  const drive = await getOwnedDrive(id, user);
  const hasApplications = await (await import('../../models/Application.js')).Application.exists({ driveId: drive._id });
  if (hasApplications) throw httpError(409, 'Drives with applications cannot be deleted; close the drive instead');
  await drive.deleteOne();
}

export async function assertCanViewDrive(drive, user) {
  if (user.role === 'placement_officer' || drive.recruiterId.equals(user._id)) return;
  if (drive.status !== 'open') throw httpError(404, 'Drive not found');
}
