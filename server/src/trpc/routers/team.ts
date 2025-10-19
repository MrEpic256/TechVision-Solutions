import { z } from 'zod';
import { router, publicProcedure } from '../index';
import { db } from '../../db';
import { teamMembers } from '../../db/schema';
import { eq, asc } from 'drizzle-orm';

export const teamRouter = router({
  list: publicProcedure
    .input(z.object({
      category: z.string().optional(),
    }))
    .query(async ({ input }) => {
      let query = db
        .select()
        .from(teamMembers)
        .orderBy(asc(teamMembers.displayOrder), asc(teamMembers.name));

      if (input.category) {
        query = query.where(eq(teamMembers.category, input.category));
      }

      const members = await query;
      return members;
    }),

  getCategories: publicProcedure
    .query(async () => {
      const members = await db
        .select({ category: teamMembers.category })
        .from(teamMembers);

      const categories = [...new Set(members.map(m => m.category))];
      return categories;
    }),
});
