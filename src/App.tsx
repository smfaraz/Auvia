/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { REVIEW_MODE, preventReviewSubmission } from './lib/review';
import { MotionConfig } from 'motion/react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { MagicMascot } from './components/MagicMascot';
import { SiteRoutes, preloadPage, styleRouteOf } from './site/SiteRoutes';
import { StickyBar } from './site/StickyBar';
import { LanguagePreference } from './site/lang';
import { initAnalytics, trackPageView } from './site/analytics';
import { rememberPage } from './site/source';
const AdminLogin = React.lazy(() => import('./pages/Admin/Login').then(m => ({ default: m.AdminLogin })));
const AdminDashboard = React.lazy(() => import('./pages/Admin/Dashboard').then(m => ({ default: m.AdminDashboard })));
import { NotFoundSite } from './site/pages/NotFoundSite';

// Pages with the lead form keep the screen clear: no chat widget covering the form (Get Started guide).
const NO_CHAT = new Set(['/get-started', '/es/como-empezar']);


class RouteBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  declare props: { children: React.ReactNode };
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section className="route-error" role="alert"><h1>This page couldn't load.</h1><p className="mt-4 mb-6">Please refresh to try again, or return to the homepage.</p><button type="button" className="btn-friendly-primary" onClick={() => window.location.reload()}>Refresh page</button> <a className="btn-friendly-outline inline-flex" href="/">Home</a></section>;
  }
}

function RouteLoading() {
  return <section className="route-loading" data-route-loading role="status" aria-label="Loading page"><span className="sr-only">Loading page</span><div aria-hidden="true"><div className="route-loading__line" /><div className="route-loading__line" /><div className="route-loading__line" /></div></section>;
}

/** Starts downloading a page as soon as someone points at, touches or tabs to its link, so it opens at once. */
function preloadOnIntent() {
  const onIntent = (event: Event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="/"]') : null;
    if (link) void preloadPage(link.pathname).catch(() => {});
  };
  const events = ['pointerover', 'touchstart', 'focusin'] as const;
  events.forEach((name) => document.addEventListener(name, onIntent, { passive: true }));
  return () => events.forEach((name) => document.removeEventListener(name, onIntent));
}

// Hash targets and route focus must wait for lazy page content to mount.
const ScrollToTopOnMount = () => {
  const { pathname, hash } = useLocation();
  const visited = React.useRef(false);
  React.useEffect(() => {
    const shouldFocus = visited.current;
    visited.current = true;
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
    let observer: MutationObserver | undefined;
    let focusFrame = 0;
    const finish = () => {
      const main = document.getElementById('main-content');
      if (!main || main.querySelector('[data-route-loading]')) return false;
      let target: HTMLElement | null = main;
      if (hash) {
        try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { target = null; }
        if (!target) return false;
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      if (shouldFocus || hash) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        focusFrame = requestAnimationFrame(() => target?.focus({ preventScroll: true }));
      }
      observer?.disconnect();
      return true;
    };
    if (!finish()) {
      observer = new MutationObserver(finish);
      observer.observe(document.getElementById('root')!, { childList: true, subtree: true });
    }
    const timeout = window.setTimeout(() => observer?.disconnect(), 15000);
    return () => { observer?.disconnect(); clearTimeout(timeout); cancelAnimationFrame(focusFrame); };
  }, [pathname, hash]);
  return null;
};

import { HelmetProvider } from 'react-helmet-async';

export default function App() {
  return (
    <MotionConfig reducedMotion="user"><HelmetProvider>
      <Router>
        <ScrollToTopOnMount />
        <AppContent />
      </Router>
    </HelmetProvider></MotionConfig>
  );
}

/** The whole page. Used by the browser and by the build (entry-server.tsx), so both draw exactly the same thing. */
export const AppContent = () => {
  const location = useLocation();
  // Auvie, chat and the scroll button are browser-only: added once the page is on screen.
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => { setMounted(true); }, []);
  React.useEffect(() => preloadOnIntent(), []);
  const isAdminPage = location.pathname.startsWith('/admin');
  React.useEffect(() => { initAnalytics(); }, []);
  React.useEffect(() => { trackPageView(location.pathname); rememberPage(location.pathname); }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col" onSubmitCapture={preventReviewSubmission}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      {REVIEW_MODE && <details className="review-preview-note"><summary>Review preview</summary><p>Forms, subscriptions, live chat and admin are disabled. Nothing is sent or saved. Managed content is unavailable; existing location fallback is shown.</p></details>}
      {!isAdminPage && <Navbar />}
      <main id="main-content" tabIndex={-1} className="flex-grow" data-route={styleRouteOf(location.pathname)}>
        <RouteBoundary key={location.pathname}><React.Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/admin/login" element={REVIEW_MODE ? <NotFoundSite /> : <AdminLogin />} />
          <Route path="/admin/dashboard" element={REVIEW_MODE ? <NotFoundSite /> : <AdminDashboard />} />
          <Route path="/admin" element={REVIEW_MODE ? <NotFoundSite /> : <AdminLogin />} />
          <Route path="*" element={<SiteRoutes />} />
        </Routes>
        </React.Suspense></RouteBoundary>
      </main>
      {!isAdminPage && <Footer />}
      {mounted && !isAdminPage && <ScrollToTopButton />}
      {mounted && !isAdminPage && <MagicMascot noChat={NO_CHAT.has(location.pathname)} />}
      {!isAdminPage && <StickyBar />}
      {!isAdminPage && <LanguagePreference />}
    </div>
  );
};
