// Build-time renderer used by prerender.js: renders each public page to HTML so the copy, H1, links and schema
// are in the HTML that search engines and AI crawlers receive (handoff build rule 1).
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import { AppContent } from './App';

export function render(url: string) {
  const helmetContext: Record<string, unknown> = {};
  const html = renderToString(
    <MotionConfig reducedMotion="user">
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <AppContent />
        </StaticRouter>
      </HelmetProvider>
    </MotionConfig>,
  );
  return { html };
}

export { missingWords } from './site/i18n/text';
export { ROUTES, canonicalOf, hreflangOf, schemaOf, isPublished } from './site/routes';
export { LEGACY_REDIRECTS, preloadAllPages, styleRouteOf } from './site/SiteRoutes';
