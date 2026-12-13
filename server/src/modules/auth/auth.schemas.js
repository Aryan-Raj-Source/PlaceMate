import { z } from 'zod';

const baseRegistration = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
  role: z.enum(['student', 'recruiter', 'placement_officer']),
});

export const registerSchema = baseRegistration.and(z.object({
  studentProfile: z.object({
    studentId: z.string().trim().min(1).max(40),
    branch: z.string().trim().min(1).max(80),
    graduationYear: z.coerce.number().int().min(2000).max(2100),
    cgpa: z.coerce.number().min(0).max(10),
  }).optional(),
  recruiterProfile: z.object({
    companyName: z.string().trim().min(1).max(120),
    contactName: z.string().trim().max(100).optional(),
    phone: z.string().trim().max(30).optional(),
  }).optional(),
  officerInviteCode: z.string().max(200).optional(),
})).superRefine((value, context) => {
  if (value.role === 'student' && !value.studentProfile) {
    context.addIssue({ code: 'custom', path: ['studentProfile'], message: 'Student profile is required' });
  }
  if (value.role === 'recruiter' && !value.recruiterProfile) {
    context.addIssue({ code: 'custom', path: ['recruiterProfile'], message: 'Recruiter profile is required' });
  }
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(128),
});
