// Remembers, for this visit only, how a family reached the enquiry form. The form lives on one page (/get-started),
// so ad tags and the page they came from would otherwise be lost on the way there.
const KEY = 'auvia-visit';
const FORM_PAGES = new Set(['/get-started', '/es/como-empezar']);
// Side trips from the form itself: they are not where the family came from.
const IGNORE = new Set(['/privacy', '/terms', '/es/privacidad', '/es/terminos']);

type Visit = { landingPage?: string; fromPage?: string; utmSource?: string; utmMedium?: string; utmCampaign?: string; referrer?: string };

const clean = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path).slice(0, 200);

function read(): Visit {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as Visit; } catch { return {}; }
}
let visit: Visit = {};
function save() {
  try { sessionStorage.setItem(KEY, JSON.stringify(visit)); } catch { /* private browsing: kept in memory only */ }
}

// Runs as the site loads, before any language redirect can drop the tags from the address.
if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/admin')) {
  visit = read();
  const q = new URLSearchParams(window.location.search);
  const tag = (name: string) => (q.get(name) ?? '').slice(0, 100);
  if (!visit.landingPage) {
    visit.landingPage = clean(window.location.pathname);
    visit.referrer = (document.referrer ?? '').slice(0, 300);
  }
  // A newer ad click replaces the older one, as a full set.
  if (tag('utm_source') || tag('utm_medium') || tag('utm_campaign')) {
    visit.utmSource = tag('utm_source');
    visit.utmMedium = tag('utm_medium');
    visit.utmCampaign = tag('utm_campaign');
  }
  save();
}

/** Called on every page change: the last page seen before the form is the page that sent the family there. */
export function rememberPage(pathname: string) {
  const path = clean(pathname);
  if (FORM_PAGES.has(path) || IGNORE.has(path) || path.startsWith('/admin')) return;
  visit.fromPage = path;
  save();
}

/** Saved with each enquiry. Page addresses and ad tags only, never answers. */
export function visitFields() {
  return {
    landingPage: visit.landingPage ?? '',
    fromPage: visit.fromPage ?? '',
    utmSource: visit.utmSource ?? '',
    utmMedium: visit.utmMedium ?? '',
    utmCampaign: visit.utmCampaign ?? '',
    referrer: visit.referrer ?? '',
  };
}
