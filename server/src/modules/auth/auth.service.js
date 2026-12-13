import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../../models/User.js';
import { StudentProfile } from '../../models/StudentProfile.js';
import { RecruiterProfile } from '../../models/RecruiterProfile.js';
import { httpError } from '../../middleware/asyncHandler.js';

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

function issueToken(user) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not configured');
  return jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

export async function register(input) {
  if (input.role === 'placement_officer') {
    const inviteCode = process.env.OFFICER_INVITE_CODE;
    if (!inviteCode || input.officerInviteCode !== inviteCode) throw httpError(403, 'A valid placement officer invite code is required');
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await User.create({ name: input.name, email: input.email, passwordHash, role: input.role });
  try {
    if (input.role === 'student') await StudentProfile.create({ ...input.studentProfile, userId: user._id });
    if (input.role === 'recruiter') await RecruiterProfile.create({ ...input.recruiterProfile, userId: user._id });
  } catch (error) {
    await User.deleteOne({ _id: user._id });
    throw error;
  }

  return { user: publicUser(user), token: issueToken(user) };
}

export async function login(input) {
  const user = await User.findOne({ email: input.email.toLowerCase(), status: 'active' }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) throw httpError(401, 'Email or password is incorrect');
  return { user: publicUser(user), token: issueToken(user) };
}
