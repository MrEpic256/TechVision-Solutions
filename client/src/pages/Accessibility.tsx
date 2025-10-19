import { useTranslation } from '@/contexts/I18nContext';

export default function AccessibilityPage() {
  const { t } = useTranslation();
  
  return (
    <div className="py-20">
      <div className="container-narrow">
        <h1 className="mb-8 font-heading text-4xl font-bold text-foreground">
          {t('legal.accessibility_title')}
        </h1>
        <div className="prose max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm text-muted-foreground">
            {t('legal.privacy_updated')}
          </p>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">{t('legal.our_commitment')}</h2>
            <p>
              TechVision Solutions is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">{t('legal.standards')}</h2>
            <p>
              Our website strives to conform to the following accessibility standards:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</li>
              <li>BITV 2.0 (Barrierefreie-Informationstechnik-Verordnung)</li>
              <li>BFSG (Barrierefreiheitsstärkungsgesetz)</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">{t('legal.features')}</h2>
            <p>Our website includes the following accessibility features:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Semantic HTML structure</li>
              <li>ARIA labels and landmarks</li>
              <li>Keyboard navigation support</li>
              <li>High contrast text</li>
              <li>Responsive design for various devices</li>
              <li>Alternative text for images</li>
              <li>Clear focus indicators</li>
              <li>Skip navigation links</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">{t('legal.known_issues')}</h2>
            <p>
              We are aware that some parts of our website may not be fully accessible. We are actively working to address these issues:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Some third-party embedded content may not be fully accessible</li>
              <li>Older PDF documents may not meet current accessibility standards</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">{t('legal.feedback')}</h2>
            <p>
              We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers, please contact us:
            </p>
            <ul className="list-none space-y-2 pl-0">
              <li>Email: <a href="mailto:accessibility@techvision.de" className="text-primary hover:underline">accessibility@techvision.de</a></li>
              <li>Phone: <a href="tel:+4903012345678" className="text-primary hover:underline">+49 (0) 30 12345678</a></li>
              <li>Address: Technologiepark 1, 10115 Berlin, Germany</li>
            </ul>
            <p className="mt-4">
              We aim to respond to accessibility feedback within 3 business days.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold text-foreground">{t('legal.technical_specs')}</h2>
            <p>
              The accessibility of our website relies on the following technologies:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>HTML5</li>
              <li>WAI-ARIA</li>
              <li>CSS3</li>
              <li>JavaScript</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
