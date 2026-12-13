import { z } from 'zod';

export const applicationStatusSchema = z.object({
  status: z.enum(['screening', 'interview', 'offer', 'rejected']),
});
export const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid resource identifier');
