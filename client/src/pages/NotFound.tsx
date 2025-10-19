import { Link } from 'wouter';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTranslation } from '@/contexts/I18nContext';

export default function NotFoundPage() {
  const { t } = useTranslation();
  
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="container-narrow text-center">
        <h1 className="mb-4 font-heading text-9xl font-bold text-primary">404</h1>
        <h2 className="mb-4 font-heading text-3xl font-bold text-foreground">
          {t('errors.404_title')}
        </h2>
        <p className="mb-8 text-lg text-muted-foreground">
          {t('errors.404_description')}
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/">
            <Button size="lg" className="group">
              <Home className="mr-2 h-5 w-5" aria-hidden="true" />
              {t('errors.go_home')}
            </Button>
          </Link>
          <Button size="lg" variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-5 w-5" aria-hidden="true" />
            {t('errors.go_back')}
          </Button>
        </div>
      </div>
    </div>
  );
}
