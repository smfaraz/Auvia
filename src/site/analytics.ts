// GA4 and Meta events without health details (Get Started guide, "Tracking, without health details").
// Only the event name, form language and UTM source are ever sent. Never age, insurance or diagnosis answers.
import { REVIEW_MODE } from '../lib/review';

type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag; fbq?: (...args: unknown[]) => void } }

const GA_ID = (import.meta.env.VITE_GA4_ID as string | undefined)?.trim();
let started = false;

export function initAnalytics() {
  if (started || REVIEW_MODE || typeof window === 'undefined' || !GA_ID) return;
  started = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); } as Gtag;
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: true });
}

export function trackPageView(path: string) {
  if (REVIEW_MODE || !GA_ID || !window.gtag) return;
  window.gtag('event', 'page_view', { page_path: path });
}

export function trackCall(location: string) {
  if (REVIEW_MODE || typeof window === 'undefined') return;
  window.gtag?.('event', 'click_to_call', { link_location: location });
}

export function trackLead(formLanguage: 'en' | 'es', utmSource: string) {
  if (REVIEW_MODE || typeof window === 'undefined') return;
  window.gtag?.('event', 'generate_lead', { form_language: formLanguage, utm_source: utmSource || '(none)' });
  if (formLanguage === 'es') window.gtag?.('event', 'generate_lead_es', { form_language: 'es', utm_source: utmSource || '(none)' });
  // Plain "Lead" event only, with no parameters. Server-side Conversions API is a separate setup.
  window.fbq?.('track', 'Lead');
}
