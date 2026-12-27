import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTE_MAP, type Lang } from './routes';

// The visitor's language choice is remembered in this browser only (no cookie, nothing sent anywhere).
const KEY = 'auvia-lang';

export function readLangPref(): Lang | null {
  try { const v = window.localStorage.getItem(KEY); return v === 'es' || v === 'en' ? v : null; } catch { return null; }
}
export function saveLangPref(lang: Lang) {
  try { window.localStorage.setItem(KEY, lang); } catch { /* private mode: still works for this visit */ }
}

export const langOfPath = (pathname: string): Lang => (pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en');

/** The same page in the other language; the home page of that language when a page has no twin. */
export function pathIn(pathname: string, lang: Lang): string {
  if (langOfPath(pathname) === lang) return pathname;
  return ROUTE_MAP[pathname]?.twin ?? (lang === 'es' ? '/es' : '/');
}

/**
 * Remembers the visitor's language without overruling a link:
 * - a link, ad or search result always opens in its own language;
 * - only someone who comes straight to the English home page (typed address or bookmark) and used Spanish before goes to /es;
 * - every later page they open: remember that page's language.
 */
export function LanguagePreference() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const last = React.useRef<string | null>(null);
  React.useEffect(() => {
    if (pathname.startsWith('/admin') || last.current === pathname) return;
    const first = last.current === null;
    last.current = pathname;
    const pageLang = langOfPath(pathname);
    if (first) {
      const pref = readLangPref();
      if (pref === 'es' && pathname === '/' && !search && !document.referrer) { navigate('/es' + hash, { replace: true }); return; }
      if (pref) return;
    }
    if (ROUTE_MAP[pathname]) saveLangPref(pageLang);
  }, [pathname, search, hash, navigate]);
  return null;
}

/** EN | ES switch: always visible in the header, on phones too. */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { pathname, hash } = useLocation();
  const current = langOfPath(pathname);
  const item = (lang: Lang, label: string, full: string) => {
    const active = current === lang;
    return (
      <Link
        to={pathIn(pathname, lang) + (active ? hash : '')}
        onClick={() => saveLangPref(lang)}
        hrefLang={lang}
        lang={lang}
        aria-current={active ? 'true' : undefined}
        aria-label={full}
        className={`lang-switch__item${active ? ' is-active' : ''}`}
      >
        {label}
      </Link>
    );
  };
  return (
    <nav className={`lang-switch ${className}`} aria-label={current === 'es' ? 'Idioma' : 'Language'}>
      {item('en', 'EN', 'English')}
      {item('es', 'ES', 'Español')}
    </nav>
  );
}
