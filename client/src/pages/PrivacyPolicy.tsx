import { useTranslation } from '@/contexts/I18nContext';

export default function PrivacyPolicyPage() {
  const { t } = useTranslation();
  
  return (
    <div className="py-20">
      <div className="container-narrow">
        <h1 className="mb-8 font-heading text-4xl font-bold text-foreground">
          {t('legal.privacy_title')}
        </h1>
        <div className="prose max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm text-muted-foreground">
            {t('legal.privacy_updated')}
          </p>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">1. Introduction</h2>
            <p>
              TechVision Solutions ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">2. Information We Collect</h2>
            <p>We collect information that you provide directly to us, including:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Name and contact information</li>
              <li>Company information</li>
              <li>Communication preferences</li>
              <li>Any other information you choose to provide</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Provide, maintain, and improve our services</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send you technical notices and support messages</li>
              <li>Communicate with you about products, services, and events</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">4. Data Sharing and Disclosure</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>With your consent</li>
              <li>To comply with legal obligations</li>
              <li>To protect our rights and safety</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">6. Your Rights (GDPR)</h2>
            <p>Under the General Data Protection Regulation (GDPR), you have the right to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Access your personal data</li>
              <li>Rectify inaccurate data</li>
              <li>Request erasure of your data</li>
              <li>Object to processing</li>
              <li>Data portability</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">7. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at:
              <br />
              Email: <a href="mailto:privacy@techvision.de" className="text-primary hover:underline">privacy@techvision.de</a>
              <br />
              Address: Technologiepark 1, 10115 Berlin, Germany
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
