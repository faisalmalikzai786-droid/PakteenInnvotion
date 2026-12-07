import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import DevPlaceholderPage from './components/common/DevPlaceholderPage';
import { DEFAULT_LOCALE, isSupportedLocale } from './config/siteConfig';
import { resolveInitialLocale } from './utils/locale';

function LocaleGuard({ children }) {
  const { locale } = useParams();
  if (!isSupportedLocale(locale)) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />;
  }
  return children;
}

function RootRedirect() {
  const preferred = typeof window !== 'undefined' ? resolveInitialLocale() : DEFAULT_LOCALE;
  return <Navigate to={`/${preferred}`} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />

      <Route
        path="/:locale"
        element={
          <LocaleGuard>
            <PublicLayout />
          </LocaleGuard>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<DevPlaceholderPage pageKey="services" />} />
        <Route path="services/:slug" element={<DevPlaceholderPage pageKey="services" />} />
        <Route path="projects" element={<DevPlaceholderPage pageKey="projects" />} />
        <Route path="projects/:slug" element={<DevPlaceholderPage pageKey="projects" />} />
        <Route path="articles" element={<DevPlaceholderPage pageKey="articles" />} />
        <Route path="articles/:slug" element={<DevPlaceholderPage pageKey="articles" />} />
        <Route path="contact" element={<DevPlaceholderPage pageKey="contact" />} />
        <Route path="request-service" element={<DevPlaceholderPage pageKey="requestService" />} />
        <Route path="privacy" element={<DevPlaceholderPage pageKey="privacy" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="*" element={<Navigate to={`/${DEFAULT_LOCALE}`} replace />} />
    </Routes>
  );
}
