import { z } from 'zod'

export const ContactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: 'Name is required.' })
    .min(2, { error: 'Must be at least 2 characters.' }),
  // Check "required" first; only a non-empty value is checked as an email
  email: z
    .string()
    .trim()
    .min(1, { error: 'Email is required.' })
    .pipe(z.email({ error: 'Invalid email.' })),
  message: z.string().trim().min(1, { error: 'Message is required.' })
})

export const NewsletterFormSchema = z.object({
  email: z.email({ error: 'Invalid email.' })
})
