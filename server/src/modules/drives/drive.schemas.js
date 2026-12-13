import { z } from 'zod';

const driveFields = {
  title: z.string().trim().min(2).max(140),
  description: z.string().trim().min(1).max(10000),
  location: z.string().trim().max(160).optional(),
  packageLpa: z.coerce.number().min(0).optional(),
  eligibility: z.object({
    minCgpa: z.coerce.number().min(0).max(10).default(0),
    branches: z.array(z.string().trim().min(1).max(80)).default([]),
    graduationYears: z.array(z.coerce.number().int().min(2000).max(2100)).default([]),
  }),
  applicationOpensAt: z.coerce.date().optional(),
  applicationDeadline: z.coerce.date(),
};

export const createDriveSchema = z.object(driveFields).refine(
  (value) => !value.applicationOpensAt || value.applicationOpensAt < value.applicationDeadline,
  { path: ['applicationDeadline'], message: 'Deadline must be after the application opening date' },
);
export const updateDriveSchema = z.object({
  ...driveFields,
  status: z.enum(['draft', 'open', 'closed']).optional(),
}).partial().refine((value) => Object.keys(value).length > 0, 'At least one field is required');
export const idParamSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid resource identifier');
