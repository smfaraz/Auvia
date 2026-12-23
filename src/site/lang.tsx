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
 * Keeps the visitor in the language they chose:
 * - first page of a visit: if they chose another language before and this page has a twin, go to the twin;
 * - every later page they open: remember that page's language.
 */
export function LanguagePreference() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const first = React.useRef(true);
  React.useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    const pageLang = langOfPath(pathname);
    if (first.current) {
      first.current = false;
      const pref = readLangPref();
      const twin = ROUTE_MAP[pathname]?.twin;
      if (pref && pref !== pageLang && twin) { navigate(twin + hash, { replace: true }); return; }
    }
    if (ROUTE_MAP[pathname]) saveLangPref(pageLang);
  }, [pathname, hash, navigate]);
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
