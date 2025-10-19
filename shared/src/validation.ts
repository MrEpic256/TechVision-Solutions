import { z } from 'zod';

// Contact Form Validation
export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(255, 'Name must be less than 255 characters'),
  email: z.string().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
  phone: z.string().max(50, 'Phone must be less than 50 characters').optional(),
  company: z.string().max(255, 'Company name must be less than 255 characters').optional(),
  subject: z.enum(['general', 'sales', 'support', 'partnership'], {
    errorMap: () => ({ message: 'Please select a valid subject' }),
  }),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000, 'Message must be less than 5000 characters'),
  privacyPolicyAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must accept the privacy policy',
  }),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

// Cookie Consent Validation
export const cookieConsentSchema = z.object({
  essentialCookies: z.boolean(),
  analyticsCookies: z.boolean(),
  marketingCookies: z.boolean(),
  privacyPolicyAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must accept the privacy policy',
  }),
});

export type CookieConsentInput = z.infer<typeof cookieConsentSchema>;

// Newsletter Subscription Validation
export const newsletterSchema = z.object({
  email: z.string().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

// Blog Post Filter Validation
export const blogFilterSchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  limit: z.number().min(1).max(100).default(10),
  offset: z.number().min(0).default(0),
});

export type BlogFilterInput = z.infer<typeof blogFilterSchema>;
