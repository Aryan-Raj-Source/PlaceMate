import { asyncHandler } from '../../middleware/asyncHandler.js';
import { login, register } from './auth.service.js';

export const registerController = asyncHandler(async (req, res) => {
  const result = await register(req.validatedBody);
  res.status(201).json(result);
});

export const loginController = asyncHandler(async (req, res) => {
  res.json(await login(req.validatedBody));
});

export const meController = (req, res) => res.json({ user: req.user });
export const logoutController = (req, res) => res.status(204).end();
