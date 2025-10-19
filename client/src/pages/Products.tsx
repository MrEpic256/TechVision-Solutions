import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTranslation } from '@/contexts/I18nContext';

export default function ProductsPage() {
  const { t } = useTranslation();
  const products = [
    {
      title: 'CloudSync Pro',
      description: 'Enterprise-grade cloud infrastructure management platform with real-time monitoring and automated scaling.',
      price: '€99',
      priceType: 'per month',
      features: [
        'Multi-cloud support (AWS, Azure, GCP)',
        'Real-time monitoring & alerts',
        'Automated cost optimization',
        'Infrastructure as Code integration',
        'Role-based access control',
        '24/7 technical support',
      ],
    },
    {
      title: 'SecureVault',
      description: 'Advanced password management and security solution for teams and enterprises.',
      price: '€49',
      priceType: 'per month',
      features: [
        'Unlimited password storage',
        'End-to-end encryption',
        'Two-factor authentication',
        'Team collaboration features',
        'Security audit reports',
        'Mobile & desktop apps',
      ],
    },
    {
      title: 'DataAnalytics Suite',
      description: 'Powerful business intelligence and analytics platform with AI-powered insights.',
      price: '€199',
      priceType: 'per month',
      features: [
        'Custom dashboards & reports',
        'Real-time data processing',
        'AI-powered predictions',
        'Data visualization tools',
        'Integration with 50+ data sources',
        'Export to multiple formats',
      ],
    },
    {
      title: 'DevOps Automation',
      description: 'Complete CI/CD automation platform for streamlined software deployment.',
      price: '€149',
      priceType: 'per month',
      features: [
        'Automated build & deployment',
        'Container orchestration',
        'Infrastructure provisioning',
        'Automated testing pipelines',
        'Rollback & recovery tools',
        'Integration with popular tools',
      ],
    },
  ];

  return (
    <div className="py-20">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
            {t('products.title')}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {t('products.description')}
          </p>
        </div>

        {/* Products Grid */}
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {products.map((product, index) => (
            <Card key={index} className="flex flex-col transition-shadow hover:shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">{product.title}</CardTitle>
                <CardDescription className="mt-2 text-base">{product.description}</CardDescription>
                <div className="mt-4">
                  <p className="font-heading text-4xl font-bold text-primary">{product.price}</p>
                  <p className="text-sm text-muted-foreground">{t('products.per_month')}</p>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <h3 className="mb-3 font-semibold text-foreground">{t('products.key_features')}</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-muted-foreground">
                      <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex gap-3">
                <Link href="/contact">
                  <Button className="flex-1">
                    {t('products.get_started')}
                  </Button>
                </Link>
                <Button variant="outline" className="flex-1">
                  {t('products.learn_more')}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Product Comparison CTA */}
        <div className="rounded-lg border border-border bg-card p-12 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground">
            {t('products.not_sure')}
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            {t('products.not_sure_desc')}
          </p>
          <Link href="/contact">
            <Button size="lg" className="group">
              {t('products.request_demo')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
