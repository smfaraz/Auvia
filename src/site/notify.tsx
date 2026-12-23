import React from 'react';
import { REVIEW_MODE } from '../lib/review';

// Cloudflare Turnstile: spam protection without puzzles. Shown only when VITE_TURNSTILE_SITE_KEY is set.
const SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim();
export const turnstileEnabled = Boolean(SITE_KEY) && !REVIEW_MODE;

type TurnstileApi = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id?: string) => void };
declare global { interface Window { turnstile?: TurnstileApi } }

let scriptPromise: Promise<void> | null = null;
function loadScript() {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Turnstile failed to load'));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export function Turnstile({ onToken, lang }: { onToken: (token: string) => void; lang: 'en' | 'es' }) {
  const box = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!turnstileEnabled || !box.current) return;
    let id: string | undefined;
    let alive = true;
    loadScript().then(() => {
      if (!alive || !box.current || !window.turnstile) return;
      id = window.turnstile.render(box.current, {
        sitekey: SITE_KEY, language: lang, appearance: 'interaction-only',
        callback: (t: string) => onToken(t), 'expired-callback': () => onToken(''), 'error-callback': () => onToken(''),
      });
    }).catch(() => onToken(''));
    return () => { alive = false; if (id) window.turnstile?.remove(id); };
  }, [lang, onToken]);
  if (!turnstileEnabled) return null;
  return <div ref={box} className="turnstile-box" />;
}

/** After a form is saved: email alert to Auvia (no answers) and welcome email to the family. Never blocks the form. */
export function notifyLead(input: { formName: 'start-here' | 'referral'; language: 'en' | 'es'; token?: string; familyEmail?: string }) {
  if (REVIEW_MODE || typeof window === 'undefined') return;
  fetch('/api/lead-notify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input), keepalive: true }).catch(() => {});
}
