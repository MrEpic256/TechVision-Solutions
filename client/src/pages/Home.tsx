import { Link } from 'wouter';
import { ArrowRight, Zap, Shield, DollarSign, HeadphonesIcon, TrendingUp, Users, Award, Target } from 'lucide-react';
import { useTranslation } from '@/contexts/I18nContext';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function HomePage() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Zap,
      title: t('features.speed_title'),
      description: t('features.speed_desc'),
    },
    {
      icon: Shield,
      title: t('features.security_title'),
      description: t('features.security_desc'),
    },
    {
      icon: DollarSign,
      title: t('features.cost_title'),
      description: t('features.cost_desc'),
    },
    {
      icon: HeadphonesIcon,
      title: t('features.support_title'),
      description: t('features.support_desc'),
    },
  ];

  const stats = [
    { value: '500+', label: t('stats.projects'), icon: Target },
    { value: '50+', label: t('stats.team_members'), icon: Users },
    { value: '15+', label: t('stats.years_experience'), icon: Award },
    { value: '98%', label: t('stats.satisfaction'), icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/20 py-20 md:py-32">
        <div className="container-wide relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              {t('hero.title')}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/contact">
                <Button size="lg" className="group">
                  {t('hero.cta_primary')}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline">
                  {t('hero.cta_secondary')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-primary/10 to-transparent" aria-hidden="true"></div>
        <div className="absolute bottom-0 right-0 h-full w-1/3 bg-gradient-to-l from-secondary/10 to-transparent" aria-hidden="true"></div>
      </section>

      {/* Features Section */}
      <section className="py-20" aria-labelledby="features-heading">
        <div className="container-wide">
          <div className="mb-12 text-center">
            <h2 id="features-heading" className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
              {t('home.why_choose')}
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              {t('home.why_choose_desc')}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-16 text-primary-foreground" aria-labelledby="stats-heading">
        <div className="container-wide">
          <h2 id="stats-heading" className="sr-only">{t('home.company_stats')}</h2>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-3 flex justify-center">
                  <stat.icon className="h-8 w-8 opacity-80" aria-hidden="true" />
                </div>
                <p className="mb-2 font-heading text-4xl font-bold md:text-5xl">{stat.value}</p>
                <p className="text-sm opacity-90 md:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20" aria-labelledby="services-heading">
        <div className="container-wide">
          <div className="mb-12 text-center">
            <h2 id="services-heading" className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
              {t('home.services_preview')}
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              {t('home.services_preview_desc')}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: t('services.cloud_title'), desc: t('services.cloud_desc') },
              { title: t('services.web_title'), desc: t('services.web_desc') },
              { title: t('services.mobile_title'), desc: t('services.mobile_desc') },
            ].map((service, index) => (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{service.desc}</CardDescription>
                  <Link href="/services">
                    <a className="inline-flex items-center text-sm font-medium text-primary hover:underline focus-outline">
                      {t('services.learn_more')}
                      <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/services">
              <Button size="lg" variant="outline">
                {t('home.view_all_services')}
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 py-20 text-primary-foreground">
        <div className="container-wide text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">
            {t('home.ready_transform')}
          </h2>
          <p className="mb-8 text-lg opacity-90 md:text-xl">
            {t('home.get_in_touch_desc')}
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="group">
              {t('home.get_free_consultation')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
