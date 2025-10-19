import { Link } from 'wouter';
import { Facebook, Github, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from '@/contexts/I18nContext';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.products'), href: '/products' },
    { name: t('nav.team'), href: '/team' },
    { name: t('nav.blog'), href: '/blog' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  const legalLinks = [
    { name: t('footer.privacy_policy'), href: '/privacy-policy' },
    { name: t('footer.cookie_policy'), href: '/cookie-policy' },
    { name: t('footer.accessibility'), href: '/accessibility' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
  ];

  return (
    <footer className="border-t border-border bg-secondary/30" role="contentinfo">
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About Section */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
              {t('footer.about_title')}
            </h3>
            <p className="mb-4 text-sm text-muted-foreground">
              {t('footer.about_desc')}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-primary focus-outline"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
              {t('footer.quick_links')}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground transition-colors hover:text-primary focus-outline">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
              {t('footer.legal')}
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground transition-colors hover:text-primary focus-outline">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
              {t('footer.contact_info')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <span>
                  Technologiepark 1<br />
                  10115 Berlin, Germany
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+4903012345678" className="hover:text-primary focus-outline">
                  +49 (0) 30 12345678
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:contact@techvision.de" className="hover:text-primary focus-outline">
                  contact@techvision.de
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} TechVision Solutions. {t('footer.rights_reserved')}.
          </p>
        </div>
      </div>
    </footer>
  );
}
