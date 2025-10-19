import { z } from 'zod';
import { router, publicProcedure } from '../index';
import { db } from '../../db';
import { blogPosts } from '../../db/schema';
import { eq, desc, like, and } from 'drizzle-orm';
import { blogFilterSchema } from '@shared/validation';

export const blogRouter = router({
  list: publicProcedure
    .input(blogFilterSchema)
    .query(async ({ input }) => {
      let query = db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.published, true))
        .orderBy(desc(blogPosts.publishedAt))
        .limit(input.limit)
        .offset(input.offset);

      if (input.category) {
        query = query.where(eq(blogPosts.category, input.category));
      }

      if (input.search) {
        query = query.where(
          like(blogPosts.title, `%${input.search}%`)
        );
      }

      const posts = await query;
      return posts;
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const post = await db
        .select()
        .from(blogPosts)
        .where(
          and(
            eq(blogPosts.slug, input.slug),
            eq(blogPosts.published, true)
          )
        )
        .limit(1);

      if (!post.length) {
        throw new Error('Blog post not found');
      }

      return post[0];
    }),

  getCategories: publicProcedure
    .query(async () => {
      const posts = await db
        .select({ category: blogPosts.category })
        .from(blogPosts)
        .where(eq(blogPosts.published, true));

      const categories = [...new Set(posts.map(p => p.category))];
      return categories;
    }),
});
