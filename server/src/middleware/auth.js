import jwt from 'jsonwebtoken';
import { asyncHandler, httpError } from './asyncHandler.js';
import { User } from '../models/User.js';

export const requireAuth = asyncHandler(async (req, res, next) => {
  const header = req.get('authorization') || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) throw httpError(401, 'Authentication required');
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not configured');

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw httpError(401, 'Invalid or expired token');
  }

  const user = await User.findById(payload.sub).select('_id name email role status');
  if (!user || user.status !== 'active') throw httpError(401, 'Account is unavailable');
  req.user = user;
  return next();
});

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(httpError(403, 'You do not have permission to perform this action'));
    }
    return next();
  };
}
