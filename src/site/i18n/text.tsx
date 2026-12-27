import React from 'react';
import { ROUTE_MAP, type Lang } from '../routes';

// The original pages are written once, in English. Their Spanish versions are the same page with this provider around
// it: every piece of text is looked up in that page's word list (src/site/i18n/es), so both languages share one design.
export type Words = Record<string, string>;
const TextContext = React.createContext<{ lang: Lang; words: Words }>({ lang: 'en', words: {} });

export function InSpanish({ words, children }: { words: Words; children: React.ReactNode }) {
  const value = React.useMemo(() => ({ lang: 'es' as const, words }), [words]);
  return <TextContext.Provider value={value}>{children}</TextContext.Provider>;
}

/** Text with no Spanish yet. The build stops if any of it shows on a page (prerender.js). */
export const missingWords = new Set<string>();

function find(words: Words, text: string) {
  const es = words[text];
  if (es === undefined && /\p{L}{2}/u.test(text)) missingWords.add(text);
  return es ?? text;
}

/** Times and phone numbers stay on one line. */
const keep = (text: string) => text.replace(/(\d) ([ap])\. m\./g, '$1\u00a0$2.\u00a0m.').replace(/(\(\d{3}\)) (?=\d{3}-)/g, '$1\u00a0');

/** `tr` gives the text in the page's language; `go` gives the same page's address in that language. */
export function useText() {
  const { lang, words } = React.useContext(TextContext);
  const tr = <V,>(text: V): V => (typeof text === 'string' ? (keep(lang === 'es' ? find(words, text) : text) as V) : text);
  const go = (to: string) => {
    if (lang !== 'es') return to;
    const [, path, rest] = /^([^?#]*)(.*)$/.exec(to)!;
    return (ROUTE_MAP[path]?.lang === 'en' && ROUTE_MAP[path].twin ? ROUTE_MAP[path].twin : path) + rest;
  };
  return { lang, tr, go };
}

/** For text written outside a component. */
export function T({ children }: { children: string }) {
  return <>{useText().tr(children)}</>;
}

/** Spanish legal pages say that the English version prevails, and link to it. */
export function LegalNote({ english }: { english: string }) {
  if (useText().lang !== 'es') return null;
  return <p className="legal-note mt-4 text-brand-sage font-medium">Esta es una traducción para su comodidad. Si hay alguna diferencia, la versión en inglés prevalece. <a href={english} hrefLang="en" lang="en" className="underline underline-offset-4">Read in English</a></p>;
}
