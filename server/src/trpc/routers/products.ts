import { z } from 'zod';
import { router, publicProcedure } from '../index';
import { db } from '../../db';
import { products } from '../../db/schema';
import { eq, asc } from 'drizzle-orm';

export const productsRouter = router({
  list: publicProcedure
    .query(async () => {
      const allProducts = await db
        .select()
        .from(products)
        .orderBy(asc(products.displayOrder), asc(products.title));

      return allProducts;
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const product = await db
        .select()
        .from(products)
        .where(eq(products.slug, input.slug))
        .limit(1);

      if (!product.length) {
        throw new Error('Product not found');
      }

      return product[0];
    }),
});
