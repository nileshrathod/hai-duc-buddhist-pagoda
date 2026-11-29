import {useEffect, useState} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {X} from 'lucide-react';
import {SiteDataProvider, useSiteData} from './context/SiteDataContext';
import {ThemeProvider} from './context/ThemeContext';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {BuddhismPage} from './pages/BuddhismPage';
import {TraditionsPage} from './pages/TraditionsPage';
import {EventsPage} from './pages/EventsPage';
import {EventDetailPage} from './pages/EventDetailPage';
import {EventRegistrationPage} from './pages/EventRegistrationPage';
import {GalleryPage} from './pages/GalleryPage';
import {VisitPage} from './pages/VisitPage';
import {ContactPage} from './pages/ContactPage';
import {DonatePage} from './pages/DonatePage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';
import {NotFoundPage} from './pages/NotFoundPage';
import {AdminPage} from './pages/admin/AdminPage';
import {resolveAppBasePath} from './utils/basePath';

function ScrollToTopOnNavigate() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 120);
        return () => window.clearTimeout(timer);
      }
      return;
    }

    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, hash]);

  return null;
}

function ThemedRouterApp() {
  const {websiteSettings} = useSiteData();
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const routerBase = resolveAppBasePath() || '/';

  return (
    <ThemeProvider adminDefaultTheme={websiteSettings.defaultTheme}>
      <BrowserRouter basename={routerBase}>
        <ScrollToTopOnNavigate />

        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
            <button
              type="button"
              onClick={() => setMapsQuotaExceeded(false)}
              aria-label="Dismiss notice"
              className="p-1 text-amber-900 hover:text-amber-950 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/buddhism" element={<BuddhismPage />} />
          <Route path="/traditions" element={<TraditionsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/events/:slug/register" element={<EventRegistrationPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/visit" element={<VisitPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <ThemedRouterApp />
    </SiteDataProvider>
  );
}
