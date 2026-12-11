import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import ServiceRequestPage from './pages/ServiceRequestPage';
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
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="projects" element={<PortfolioPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="articles" element={<ArticlesPage />} />
        <Route path="articles/:slug" element={<ArticleDetailPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="request-service" element={<ServiceRequestPage />} />
        <Route path="privacy" element={<DevPlaceholderPage pageKey="privacy" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="*" element={<Navigate to={`/${DEFAULT_LOCALE}`} replace />} />
    </Routes>
  );
}
