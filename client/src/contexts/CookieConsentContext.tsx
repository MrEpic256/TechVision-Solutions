import React, { createContext, useContext, useState, useEffect } from 'react';

interface CookieConsent {
  essentialCookies: boolean;
  analyticsCookies: boolean;
  marketingCookies: boolean;
  privacyPolicyAccepted: boolean;
  consentGiven: boolean;
}

interface CookieConsentContextType {
  consent: CookieConsent;
  updateConsent: (newConsent: Partial<CookieConsent>) => void;
  showBanner: boolean;
  closeBanner: () => void;
}

const defaultConsent: CookieConsent = {
  essentialCookies: true,
  analyticsCookies: false,
  marketingCookies: false,
  privacyPolicyAccepted: false,
  consentGiven: false,
};

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<CookieConsent>(() => {
    const stored = localStorage.getItem('cookieConsent');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultConsent;
      }
    }
    return defaultConsent;
  });

  const [showBanner, setShowBanner] = useState(!consent.consentGiven);

  useEffect(() => {
    localStorage.setItem('cookieConsent', JSON.stringify(consent));
  }, [consent]);

  const updateConsent = (newConsent: Partial<CookieConsent>) => {
    setConsent((prev) => ({
      ...prev,
      ...newConsent,
      consentGiven: true,
    }));
    setShowBanner(false);
  };

  const closeBanner = () => {
    setShowBanner(false);
  };

  return (
    <CookieConsentContext.Provider value={{ consent, updateConsent, showBanner, closeBanner }}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }
  return context;
}
