import { router } from '../index';
import { contactRouter } from './contact';
import { cookieRouter } from './cookies';
import { blogRouter } from './blog';
import { teamRouter } from './team';
import { servicesRouter } from './services';
import { productsRouter } from './products';

export const appRouter = router({
  contact: contactRouter,
  cookies: cookieRouter,
  blog: blogRouter,
  team: teamRouter,
  services: servicesRouter,
  products: productsRouter,
});

export type AppRouter = typeof appRouter;
