import { Target, Eye, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { useTranslation } from '@/contexts/I18nContext';

export default function AboutPage() {
  const { t } = useTranslation();
  
  const values = [
    { icon: Target, title: t('about.innovation'), description: t('about.innovation_desc') },
    { icon: Award, title: t('about.quality'), description: t('about.quality_desc') },
    { icon: TrendingUp, title: t('about.reliability'), description: t('about.reliability_desc') },
    { icon: Eye, title: t('about.partnership'), description: t('about.partnership_desc') },
  ];

  const timeline = [
    { year: '2010', event: t('about.company_founded'), description: t('about.company_founded_desc') },
    { year: '2015', event: t('about.european_expansion'), description: t('about.european_expansion_desc') },
    { year: '2020', event: t('about.projects_milestone'), description: t('about.projects_milestone_desc') },
    { year: '2024', event: t('about.berlin_office'), description: t('about.berlin_office_desc') },
  ];

  return (
    <div className="py-20">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
            {t('about.title')}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {t('about.description')}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t('about.mission_title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {t('about.mission_text')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t('about.vision_title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {t('about.vision_text')}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <h2 className="mb-12 text-center font-heading text-3xl font-bold text-foreground">
            {t('about.core_values')}
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-8 w-8 text-primary" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Company Timeline */}
        <div className="mb-20">
          <h2 className="mb-12 text-center font-heading text-3xl font-bold text-foreground">
            {t('about.our_journey')}
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 h-full w-0.5 -translate-x-1/2 bg-border" aria-hidden="true"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="inline-block rounded-lg bg-card p-6 shadow-md">
                      <p className="mb-2 font-heading text-2xl font-bold text-primary">{item.year}</p>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">{item.event}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-primary"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="rounded-lg bg-secondary/30 p-12 text-center">
          <h2 className="mb-8 font-heading text-3xl font-bold text-foreground">
            {t('about.certifications_awards')}
          </h2>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {['ISO 27001', 'ISO 9001', 'Best IT Company 2023', 'Google Cloud Partner'].map((cert, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-10 w-10 text-primary" aria-hidden="true" />
                </div>
                <p className="font-medium text-foreground">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
