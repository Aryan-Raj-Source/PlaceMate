import { StudentProfile } from '../../models/StudentProfile.js';
import { RecruiterProfile } from '../../models/RecruiterProfile.js';
import { httpError } from '../../middleware/asyncHandler.js';

export async function getStudentProfile(userId) {
  const profile = await StudentProfile.findOne({ userId });
  if (!profile) throw httpError(404, 'Student profile not found');
  return profile;
}

export async function updateStudentProfile(userId, changes) {
  const profile = await StudentProfile.findOneAndUpdate({ userId }, { $set: changes }, { new: true, runValidators: true });
  if (!profile) throw httpError(404, 'Student profile not found');
  return profile;
}

export async function getRecruiterProfile(userId) {
  const profile = await RecruiterProfile.findOne({ userId });
  if (!profile) throw httpError(404, 'Recruiter profile not found');
  return profile;
}

export async function updateRecruiterProfile(userId, changes) {
  const profile = await RecruiterProfile.findOneAndUpdate({ userId }, { $set: changes }, { new: true, runValidators: true });
  if (!profile) throw httpError(404, 'Recruiter profile not found');
  return profile;
}
