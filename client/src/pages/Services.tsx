import { Cloud, Code, Smartphone, Shield, Brain, Users, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { useTranslation } from '@/contexts/I18nContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function ServicesPage() {
  const { t } = useTranslation();

  const services = [
    {
      icon: Cloud,
      title: t('services.cloud_title'),
      description: t('services.cloud_desc'),
      features: [
        'AWS, Azure, Google Cloud Consulting',
        'Cloud Migration & Optimization',
        'Infrastructure as Code',
        'Cost Optimization Strategies',
      ],
    },
    {
      icon: Code,
      title: t('services.web_title'),
      description: t('services.web_desc'),
      features: [
        'Custom Web Applications',
        'E-commerce Solutions',
        'Progressive Web Apps (PWA)',
        'API Development & Integration',
      ],
    },
    {
      icon: Smartphone,
      title: t('services.mobile_title'),
      description: t('services.mobile_desc'),
      features: [
        'Native iOS Development',
        'Native Android Development',
        'Cross-platform Solutions (React Native)',
        'Mobile App Consulting',
      ],
    },
    {
      icon: Shield,
      title: t('services.security_title'),
      description: t('services.security_desc'),
      features: [
        'Security Audits & Assessments',
        'Penetration Testing',
        'Compliance Management (GDPR, ISO)',
        'Incident Response Planning',
      ],
    },
    {
      icon: Brain,
      title: t('services.ai_title'),
      description: t('services.ai_desc'),
      features: [
        'Machine Learning Model Development',
        'Natural Language Processing',
        'Computer Vision Solutions',
        'Process Automation with AI',
      ],
    },
    {
      icon: Users,
      title: t('services.consulting_title'),
      description: t('services.consulting_desc'),
      features: [
        'IT Strategy & Planning',
        'Digital Transformation Roadmaps',
        'Technology Stack Selection',
        'Project Management & Delivery',
      ],
    },
  ];

  return (
    <div className="py-20">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
            {t('services.title')}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {t('home.services_preview_desc')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <service.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="mt-2">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-muted-foreground">
                      <span className="mr-2 mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="rounded-lg bg-primary p-12 text-center text-primary-foreground">
          <h2 className="mb-4 font-heading text-3xl font-bold">
            {t('products.not_sure')}
          </h2>
          <p className="mb-8 text-lg opacity-90">
            {t('products.not_sure_desc')}
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="group">
              {t('contact.get_in_touch')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
