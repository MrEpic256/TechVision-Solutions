import { useTranslation } from '@/contexts/I18nContext';

export default function CookiePolicyPage() {
  const { t } = useTranslation();
  
  return (
    <div className="py-20">
      <div className="container-narrow">
        <h1 className="mb-8 font-heading text-4xl font-bold text-foreground">
          {t('legal.cookie_title')}
        </h1>
        <div className="prose max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm text-muted-foreground">
            {t('legal.privacy_updated')}
          </p>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and improving site functionality.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">2. Types of Cookies We Use</h2>
            
            <h3 className="mb-2 mt-4 font-semibold text-foreground">Essential Cookies</h3>
            <p>
              These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.
            </p>

            <h3 className="mb-2 mt-4 font-semibold text-foreground">Analytics Cookies</h3>
            <p>
              We use analytics cookies to understand how visitors interact with our website. This helps us improve our content and user experience.
            </p>

            <h3 className="mb-2 mt-4 font-semibold text-foreground">Marketing Cookies</h3>
            <p>
              These cookies track your online activity to help advertisers deliver more relevant advertising or to limit how many times you see an ad.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">3. Managing Your Cookie Preferences</h2>
            <p>
              You can manage your cookie preferences at any time through our cookie consent banner or by adjusting your browser settings. Please note that disabling certain cookies may impact your experience on our website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">4. Third-Party Cookies</h2>
            <p>
              Some cookies on our site are placed by third-party services. We use these services for analytics and marketing purposes. These third parties have their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">5. Contact Us</h2>
            <p>
              If you have questions about our use of cookies, please contact us at:
              <br />
              Email: <a href="mailto:privacy@techvision.de" className="text-primary hover:underline">privacy@techvision.de</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
