import { z } from 'zod';
import { router, publicProcedure } from '../index';
import { db } from '../../db';
import { contactSubmissions } from '../../db/schema';
import { contactFormSchema } from '@shared/validation';

export const contactRouter = router({
  submit: publicProcedure
    .input(contactFormSchema)
    .mutation(async ({ input }) => {
      const newSubmission = await db.insert(contactSubmissions).values({
        name: input.name,
        email: input.email,
        phone: input.phone,
        company: input.company,
        subject: input.subject,
        message: input.message,
      });

      // Here you would typically send an email notification
      // await sendEmailNotification(input);

      return {
        success: true,
        message: 'Your message has been submitted successfully. We will contact you soon.',
      };
    }),

  getSubmissions: publicProcedure
    .input(z.object({
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }))
    .query(async ({ input }) => {
      const submissions = await db
        .select()
        .from(contactSubmissions)
        .limit(input.limit)
        .offset(input.offset)
        .orderBy(contactSubmissions.submittedAt);

      return submissions;
    }),
});
