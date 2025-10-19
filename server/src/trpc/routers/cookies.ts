import { router, publicProcedure } from '../index';
import { db } from '../../db';
import { cookieConsents } from '../../db/schema';
import { cookieConsentSchema } from '@shared/validation';

export const cookieRouter = router({
  saveConsent: publicProcedure
    .input(cookieConsentSchema)
    .mutation(async ({ input, ctx }) => {
      const sessionId = ctx.req.sessionID || ctx.req.ip || 'unknown';
      const userAgent = ctx.req.headers['user-agent'] || 'unknown';
      
      // Cookie consent expires in 1 year
      const expiresAt = new Date();
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);

      await db.insert(cookieConsents).values({
        sessionId,
        essentialCookies: input.essentialCookies ? 'accepted' : 'rejected',
        analyticsCookies: input.analyticsCookies ? 'accepted' : 'rejected',
        marketingCookies: input.marketingCookies ? 'accepted' : 'rejected',
        privacyPolicyAccepted: input.privacyPolicyAccepted ? 'accepted' : 'rejected',
        expiresAt,
        userAgent,
      });

      return {
        success: true,
        message: 'Cookie preferences saved successfully.',
      };
    }),
});
