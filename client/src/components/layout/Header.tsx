import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Globe } from 'lucide-react';
import { useTranslation } from '@/contexts/I18nContext';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { cn } from '@/lib/utils';

export default function Header() {
  const [location] = useLocation();
  const { t, language, setLanguage } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navigation = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.products'), href: '/products' },
    { name: t('nav.team'), href: '/team' },
    { name: t('nav.blog'), href: '/blog' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  const languages = [
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  ];

  const currentLang = languages.find(lang => lang.code === language);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container-wide flex h-16 items-center justify-between" aria-label="Main navigation">
        <div className="flex items-center">
          <Link href="/">
            <a className="flex items-center space-x-2 focus-outline">
              <span className="font-heading text-2xl font-bold text-primary">TechVision</span>
            </a>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-8 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              <a
                className={`text-sm font-medium transition-colors hover:text-primary focus-outline ${
                  location === item.href ? 'text-primary' : 'text-foreground'
                }`}
              >
                {item.name}
              </a>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeSwitcher />
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary focus-outline"
              aria-expanded={langMenuOpen}
              aria-haspopup="true"
              aria-label="Select language"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{currentLang?.flag} {currentLang?.code.toUpperCase()}</span>
            </button>
            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-md border border-border bg-card shadow-lg">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as 'de' | 'en' | 'uk');
                      setLangMenuOpen(false);
                    }}
                    className={cn(
                      'block w-full px-4 py-2 text-left text-sm text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
                      language === lang.code && 'bg-primary text-primary-foreground font-semibold'
                    )}
                  >
                    {lang.flag} {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="rounded-md p-2 text-foreground hover:bg-secondary focus-outline md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border md:hidden">
          <div className="container-wide space-y-1 py-4">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={cn(
                    'block rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-secondary focus-outline',
                    location === item.href ? 'bg-secondary text-primary' : 'text-foreground'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={location === item.href ? 'page' : undefined}
                >
                  {item.name}
                </a>
              </Link>
            ))}
            <div className="border-t border-border pt-4">
              <p className="px-3 pb-2 text-sm font-medium text-muted-foreground">Theme & Language</p>
              <div className="px-3 pb-3">
                <ThemeSwitcher />
              </div>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code as 'de' | 'en' | 'uk');
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    'block w-full rounded-md px-3 py-2 text-left text-base transition-colors hover:bg-secondary focus-outline',
                    language === lang.code && 'bg-secondary font-semibold'
                  )}
                >
                  {lang.flag} {lang.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
