import { z } from 'zod';

export const studentProfileSchema = z.object({
  studentId: z.string().trim().min(1).max(40),
  branch: z.string().trim().min(1).max(80),
  graduationYear: z.coerce.number().int().min(2000).max(2100),
  cgpa: z.coerce.number().min(0).max(10),
}).partial().refine((value) => Object.keys(value).length > 0, 'At least one profile field is required');

export const recruiterProfileSchema = z.object({
  companyName: z.string().trim().min(1).max(120).optional(),
  contactName: z.string().trim().max(100).optional(),
  phone: z.string().trim().max(30).optional(),
}).refine((value) => Object.keys(value).length > 0, 'At least one profile field is required');
