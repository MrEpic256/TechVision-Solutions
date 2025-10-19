import { Route, Switch } from 'wouter';
import { I18nProvider } from './contexts/I18nContext';
import { CookieConsentProvider } from './contexts/CookieConsentContext';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CookieBanner from './components/CookieBanner';

// Pages
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import ServicesPage from './pages/Services';
import ProductsPage from './pages/Products';
import TeamPage from './pages/Team';
import BlogPage from './pages/Blog';
import BlogPostPage from './pages/BlogPost';
import ContactPage from './pages/Contact';
import PrivacyPolicyPage from './pages/PrivacyPolicy';
import CookiePolicyPage from './pages/CookiePolicy';
import AccessibilityPage from './pages/Accessibility';
import NotFoundPage from './pages/NotFound';

function App() {
  return (
    <I18nProvider>
      <CookieConsentProvider>
        <div className="flex min-h-screen flex-col">
          {/* Skip to main content link for accessibility */}
          <a
            href="#main-content"
            className="skip-to-content"
            aria-label="Skip to main content"
          >
            Skip to main content
          </a>

          <Header />

          <main id="main-content" className="flex-1" role="main">
            <Switch>
              <Route path="/" component={HomePage} />
              <Route path="/about" component={AboutPage} />
              <Route path="/services" component={ServicesPage} />
              <Route path="/products" component={ProductsPage} />
              <Route path="/team" component={TeamPage} />
              <Route path="/blog" component={BlogPage} />
              <Route path="/blog/:slug" component={BlogPostPage} />
              <Route path="/contact" component={ContactPage} />
              <Route path="/privacy-policy" component={PrivacyPolicyPage} />
              <Route path="/cookie-policy" component={CookiePolicyPage} />
              <Route path="/accessibility" component={AccessibilityPage} />
              <Route component={NotFoundPage} />
            </Switch>
          </main>

          <Footer />
          <CookieBanner />
        </div>
      </CookieConsentProvider>
    </I18nProvider>
  );
}

export default App;
