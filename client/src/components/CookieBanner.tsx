import { useState } from 'react';
import { X } from 'lucide-react';
import { useCookieConsent } from '@/contexts/CookieConsentContext';
import { useTranslation } from '@/contexts/I18nContext';
import { Button } from '@/components/ui/Button';
import { trpc } from '@/lib/trpc';

export default function CookieBanner() {
  const { showBanner, updateConsent, closeBanner } = useCookieConsent();
  const { t } = useTranslation();
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState({
    essentialCookies: true,
    analyticsCookies: false,
    marketingCookies: false,
  });

  const saveConsentMutation = trpc.cookies.saveConsent.useMutation();

  if (!showBanner) return null;

  const handleAcceptAll = async () => {
    const consent = {
      essentialCookies: true,
      analyticsCookies: true,
      marketingCookies: true,
      privacyPolicyAccepted: true,
    };
    
    // Update locally first (works even if backend is down)
    updateConsent(consent);
    
    // Try to save to backend (non-blocking)
    try {
      await saveConsentMutation.mutateAsync(consent);
    } catch (error) {
      console.warn('Failed to save consent to backend:', error);
      // Continue anyway - consent is saved locally
    }
  };

  const handleRejectAll = async () => {
    const consent = {
      essentialCookies: true,
      analyticsCookies: false,
      marketingCookies: false,
      privacyPolicyAccepted: true,
    };
    
    // Update locally first (works even if backend is down)
    updateConsent(consent);
    
    // Try to save to backend (non-blocking)
    try {
      await saveConsentMutation.mutateAsync(consent);
    } catch (error) {
      console.warn('Failed to save consent to backend:', error);
      // Continue anyway - consent is saved locally
    }
  };

  const handleSavePreferences = async () => {
    const consent = {
      ...preferences,
      privacyPolicyAccepted: true,
    };
    
    // Update locally first (works even if backend is down)
    updateConsent(consent);
    
    // Try to save to backend (non-blocking)
    try {
      await saveConsentMutation.mutateAsync(consent);
    } catch (error) {
      console.warn('Failed to save consent to backend:', error);
      // Continue anyway - consent is saved locally
    }
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background shadow-lg"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-description"
    >
      <div className="container-wide py-6">
        {!showCustomize ? (
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex-1">
              <h2 id="cookie-banner-title" className="mb-2 font-heading text-lg font-semibold">
                {t('cookies.title')}
              </h2>
              <p id="cookie-banner-description" className="text-sm text-muted-foreground">
                {t('cookies.description')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" size="sm" onClick={handleRejectAll}>
                {t('cookies.reject_all')}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setShowCustomize(true)}>
                {t('cookies.customize')}
              </Button>
              <Button size="sm" onClick={handleAcceptAll}>
                {t('cookies.accept_all')}
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-lg font-semibold">
                {t('cookies.customize')}
              </h2>
              <button
                onClick={() => setShowCustomize(false)}
                className="rounded-md p-1 hover:bg-secondary focus-outline"
                aria-label="Close customize menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t('cookies.essential')}</p>
                  <p className="text-sm text-muted-foreground">Always enabled</p>
                </div>
                <input
                  type="checkbox"
                  checked={true}
                  disabled
                  className="h-5 w-5"
                  aria-label="Essential cookies (required)"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t('cookies.analytics')}</p>
                  <p className="text-sm text-muted-foreground">Help us improve our website</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.analyticsCookies}
                  onChange={(e) => setPreferences({ ...preferences, analyticsCookies: e.target.checked })}
                  className="h-5 w-5"
                  aria-label="Analytics cookies"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t('cookies.marketing')}</p>
                  <p className="text-sm text-muted-foreground">Personalized advertisements</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.marketingCookies}
                  onChange={(e) => setPreferences({ ...preferences, marketingCookies: e.target.checked })}
                  className="h-5 w-5"
                  aria-label="Marketing cookies"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowCustomize(false)}>
                {t('common.back')}
              </Button>
              <Button onClick={handleSavePreferences}>
                {t('cookies.save_preferences')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
