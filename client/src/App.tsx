import { Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}
import ErrorBoundary from "./components/ErrorBoundary";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
const CalculatorsListPage = lazy(() => import("./pages/CalculatorsListPage"));
const CalculatorPage = lazy(() => import("./pages/CalculatorPage"));
const BlogListPage = lazy(() => import("./pages/BlogListPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const AboutUsPage = lazy(() => import("./pages/AboutUsPage"));
const ContactUsPage = lazy(() => import("./pages/ContactUsPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const TermsAndConditionsPage = lazy(() => import("./pages/TermsAndConditionsPage"));
const DisclaimerPage = lazy(() => import("./pages/DisclaimerPage"));
const CookiePolicyPage = lazy(() => import("./pages/CookiePolicyPage"));
const AffiliateDisclosurePage = lazy(() => import("./pages/AffiliateDisclosurePage"));
const DmcaPolicyPage = lazy(() => import("./pages/DmcaPolicyPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function App() {
  return (
    <ErrorBoundary><Suspense fallback={<p role="status" className="p-10 text-center">Loading…</p>}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="calculators" element={<CalculatorsListPage />} />
          <Route path="calculators/category/:category" element={<CalculatorsListPage />} />
          <Route path="calculators/:slug" element={<CalculatorPage />} />
          <Route path="blog" element={<BlogListPage />} />
          <Route path="blog/topic/:topic" element={<BlogListPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path="about-us" element={<AboutUsPage />} />
          <Route path="contact-us" element={<ContactUsPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms-and-conditions" element={<TermsAndConditionsPage />} />
          <Route path="disclaimer" element={<DisclaimerPage />} />
          <Route path="cookie-policy" element={<CookiePolicyPage />} />
          <Route path="affiliate-disclosure" element={<AffiliateDisclosurePage />} />
          <Route path="dmca-policy" element={<DmcaPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense></ErrorBoundary>
  );
}

export default App;
