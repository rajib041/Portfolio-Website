import { z } from 'zod'

const singleLine = max => z.string().trim().min(1).max(max).regex(/^[^\r\n]+$/)

export const contactSchema = z.object({
  name: singleLine(80),
  email: z.string().trim().max(254).pipe(z.email()),
  subject: singleLine(150),
  message: z.string().trim().min(1).max(4000),
  website: z.literal('').optional()
})
