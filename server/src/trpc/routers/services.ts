import { z } from 'zod';
import { router, publicProcedure } from '../index';
import { db } from '../../db';
import { services } from '../../db/schema';
import { eq, asc } from 'drizzle-orm';

export const servicesRouter = router({
  list: publicProcedure
    .query(async () => {
      const allServices = await db
        .select()
        .from(services)
        .orderBy(asc(services.displayOrder), asc(services.title));

      return allServices;
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const service = await db
        .select()
        .from(services)
        .where(eq(services.slug, input.slug))
        .limit(1);

      if (!service.length) {
        throw new Error('Service not found');
      }

      return service[0];
    }),
});
