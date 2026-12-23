// Build-time renderer used by prerender.js: renders each public page to HTML so the copy, H1, links and schema
// are in the HTML that search engines and AI crawlers receive (handoff build rule 1).
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SiteRoutes, styleRouteOf } from './site/SiteRoutes';

export function render(url: string) {
  const helmetContext: Record<string, unknown> = {};
  const html = renderToString(
    <MotionConfig reducedMotion="always">
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <div className="min-h-screen flex flex-col">
            <a href="#main-content" className="skip-link">Skip to content</a>
            <Navbar />
            <main id="main-content" tabIndex={-1} className="flex-grow" data-route={styleRouteOf(url)}>
              <SiteRoutes />
            </main>
            <Footer />
          </div>
        </StaticRouter>
      </HelmetProvider>
    </MotionConfig>,
  );
  return { html };
}

export { ROUTES, canonicalOf, hreflangOf, schemaOf, isPublished } from './site/routes';
export { LEGACY_REDIRECTS } from './site/SiteRoutes';
