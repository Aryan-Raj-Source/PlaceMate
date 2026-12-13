import mongoose from 'mongoose';
import { Application } from '../../models/Application.js';
import { JobDrive } from '../../models/JobDrive.js';
import { StudentProfile } from '../../models/StudentProfile.js';
import { httpError } from '../../middleware/asyncHandler.js';
import { checkEligibility } from '../drives/eligibility.js';

function validId(id) {
  if (!mongoose.isValidObjectId(id)) throw httpError(400, 'Invalid resource identifier');
  return id;
}

export async function apply(userId, driveId) {
  const [student, drive] = await Promise.all([
    StudentProfile.findOne({ userId }),
    JobDrive.findById(validId(driveId)),
  ]);
  if (!student) throw httpError(400, 'Complete your student profile before applying');
  if (!drive) throw httpError(404, 'Drive not found');

  const result = checkEligibility(student, drive);
  if (!result.eligible) throw Object.assign(httpError(400, 'You are not eligible to apply'), { details: result.reasons });

  try {
    return await Application.create({
      driveId: drive._id,
      studentId: student._id,
      eligibilitySnapshot: {
        cgpa: student.cgpa,
        branch: student.branch,
        graduationYear: student.graduationYear,
        criteria: drive.eligibility.toObject(),
      },
    });
  } catch (error) {
    if (error.code === 11000) throw httpError(409, 'You have already applied to this drive');
    throw error;
  }
}

export async function listMyApplications(userId) {
  const student = await StudentProfile.findOne({ userId });
  if (!student) throw httpError(400, 'Complete your student profile first');
  return Application.find({ studentId: student._id }).populate('driveId').sort({ createdAt: -1 });
}

export async function listDriveApplications(user, driveId) {
  const drive = await JobDrive.findById(validId(driveId));
  if (!drive) throw httpError(404, 'Drive not found');
  if (user.role !== 'placement_officer' && !drive.recruiterId.equals(user._id)) throw httpError(403, 'You cannot view applicants for this drive');
  return Application.find({ driveId: drive._id }).populate({ path: 'studentId', populate: { path: 'userId', select: 'name email' } }).sort({ createdAt: -1 });
}

export async function updateStatus(user, applicationId, status) {
  const application = await Application.findById(validId(applicationId)).populate('driveId');
  if (!application) throw httpError(404, 'Application not found');
  if (user.role !== 'placement_officer' && !application.driveId.recruiterId.equals(user._id)) throw httpError(403, 'You cannot manage this application');
  application.status = status;
  application.statusUpdatedAt = new Date();
  await application.save();
  return application;
}

export async function listApplicationsForDashboard(user) {
  if (user.role === 'student') {
    const student = await StudentProfile.findOne({ userId: user._id });
    return student ? Application.find({ studentId: student._id }) : [];
  }
  if (user.role === 'recruiter') {
    const drives = await JobDrive.find({ recruiterId: user._id }).select('_id');
    return Application.find({ driveId: { $in: drives.map((drive) => drive._id) } });
  }
  return Application.find({});
}
