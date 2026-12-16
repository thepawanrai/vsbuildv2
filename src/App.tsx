import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ScrollToTop } from './components/ScrollToTop';
import { Layout } from './layouts/Layout';
import { initAnalytics } from './utils/analytics';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesOverviewPage = lazy(() => import('./pages/ServicesOverviewPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const FAQsPage = lazy(() => import('./pages/FAQsPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const ReferAndEarnPage = lazy(() => import('./pages/ReferAndEarnPage'));
const ChannelPartnerPage = lazy(() => import('./pages/ChannelPartnerPage'));
const DigitalVisitingCardPage = lazy(
  () => import('./pages/DigitalVisitingCardPage'),
);
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const CancellationPolicyPage = lazy(
  () => import('./pages/CancellationPolicyPage'),
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-[#FBFCFE]">
      <div className="w-8 h-8 rounded-full border-2 border-[#C9CCD2] border-t-[var(--brand-accent)] animate-spin" />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesOverviewPage />} />
            <Route
              path="/services/architecture"
              element={<ServiceDetailPage slug="architecture" />}
            />
            <Route
              path="/services/residential-construction"
              element={<ServiceDetailPage slug="residential-construction" />}
            />
            <Route
              path="/services/renovation-remodeling"
              element={<ServiceDetailPage slug="renovation-remodeling" />}
            />
            <Route
              path="/services/interior-design"
              element={<ServiceDetailPage slug="interior-design" />}
            />
            <Route
              path="/services/real-estate"
              element={<ServiceDetailPage slug="real-estate" />}
            />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/portfolio" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faqs" element={<FAQsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/refer-and-earn" element={<ReferAndEarnPage />} />
            <Route path="/channel-partner" element={<ChannelPartnerPage />} />
            <Route
              path="/visiting-card"
              element={<DigitalVisitingCardPage />}
            />
            <Route path="/card" element={<DigitalVisitingCardPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route
              path="/cancellation-policy"
              element={<CancellationPolicyPage />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
    </MotionConfig>
  );
}
