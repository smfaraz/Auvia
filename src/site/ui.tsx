import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Clock3 } from 'lucide-react';
import { ROUTE_MAP, canonicalOf, hreflangOf, schemaOf, isPublished, type Lang } from './routes';
import { REVIEW_MODE } from '../lib/review';
import { ACCEPTED_PLANS, PHONE, PHONE_TEL, REVIEWED_LINE_EN, REVIEWED_LINE_ES, MASCOT_PATH } from './facts';
import type { Faq } from './faqs';
import { trackCall } from './analytics';
import { AuvieSpot } from '../components/auvie/Auvie';
import { Scene, type SceneName } from '../components/auvie/scenes';

export function langOf(pathname: string): Lang {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
}
export function useLang(): Lang {
  return langOf(useLocation().pathname);
}

/** Head tags for a registered route: title, description, canonical, hreflang, schema. Prerender writes the same tags. */
export function Seo({ path }: { path: string }) {
  const meta = ROUTE_MAP[path];
  if (!meta) return null;
  const schema = schemaOf(meta);
  return (
    <Helmet htmlAttributes={{ lang: meta.lang === 'es' ? 'es' : 'en' }}>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={canonicalOf(meta.path)} />
      {hreflangOf(meta).map((h) => <link key={h.hreflang} rel="alternate" hrefLang={h.hreflang} href={h.href} />)}
      <meta property="og:type" content={meta.article ? 'article' : 'website'} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonicalOf(meta.path)} />
      <meta property="og:locale" content={meta.lang === 'es' ? 'es_US' : 'en_US'} />
      <meta name="robots" content={meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      {schema.map((s, i) => <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>)}
    </Helmet>
  );
}

export function CallLink({ className = 'btn btn-white', where, children, lang }: { className?: string; where: string; children?: React.ReactNode; lang?: Lang }) {
  const l = lang ?? 'en';
  return (
    <a href={`tel:${PHONE_TEL}`} className={className} onClick={() => trackCall(where)}>
      <Phone size={18} aria-hidden="true" />
      {children ?? (l === 'es' ? `Llame al ${PHONE}` : `Call ${PHONE}`)}
    </a>
  );
}

/** Every button that leads to the enquiry form. The form is only on /get-started and /es/como-empezar. `tour` marks a tour request. */
export function StartLink({ className = 'btn btn-blue', children, lang, tour }: { className?: string; children?: React.ReactNode; lang?: Lang; tour?: boolean }) {
  const l = lang ?? 'en';
  return <Link to={`${l === 'es' ? '/es/como-empezar' : '/get-started'}${tour ? '?for=tour' : ''}#start-form`} className={className}>{children ?? (l === 'es' ? 'Empiece aquí' : 'Get started')}</Link>;
}

/** Card that stands where a page used to repeat the form: it sends families to the one form. */
export function StartCard({ lang = 'en', tour, bare, headingLevel = 2 }: { lang?: Lang; tour?: boolean; bare?: boolean; headingLevel?: 2 | 3 }) {
  const es = lang === 'es';
  const H = headingLevel === 3 ? 'h3' : 'h2';
  return (
    <div className={`form-card start-card${bare ? ' form-card--bare' : ''}`}>
      <H>{es ? 'Empiece aquí' : 'Get started'}</H>
      <p style={{ marginTop: 6 }}>{es ? 'Llámenos o llene un formulario corto, en español o en inglés.' : 'Call or fill out a short form, in English or Spanish.'}</p>
      <Scene name={tour ? 'arrive' : 'phone'} />
      <p>{es ? 'Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.' : 'Our team will reach out within 24 hours on business days.'}</p>
      <div className="btn-row">
        <StartLink lang={lang} tour={tour}>{tour ? (es ? 'Agende una visita' : 'Book a tour') : undefined}</StartLink>
        <CallLink where={tour ? 'tour-card' : 'start-card'} lang={lang} />
      </div>
    </div>
  );
}

export function TourLink({ className = 'btn btn-white', lang, children }: { className?: string; lang?: Lang; children?: React.ReactNode }) {
  const l = lang ?? 'en';
  return <Link to={l === 'es' ? '/es/como-empezar?for=tour#start-form' : '/get-started?for=tour#start-form'} className={className}>{children ?? (l === 'es' ? 'Visite el centro' : 'Book a tour')}</Link>;
}

export function Crumbs({ path }: { path: string }) {
  const meta = ROUTE_MAP[path];
  if (!meta || !meta.crumbs.length) return null;
  const es = meta.lang === 'es';
  const items = [{ name: es ? 'Inicio' : 'Home', to: es ? '/es' : '/' }];
  meta.crumbs.forEach((name, i) => items.push({ name, to: i === meta.crumbs.length - 1 ? meta.path : (meta.parents?.[i] ?? meta.path) }));
  return (
    <nav className="crumbs" aria-label={es ? 'Ruta de navegación' : 'Breadcrumb'}>
      <ol>
        {items.map((it, i) => (
          <li key={it.to + i}>{i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link to={it.to}>{it.name}</Link>}</li>
        ))}
      </ol>
    </nav>
  );
}

/** Standard page hero: breadcrumbs, the one H1, lead paragraph and optional actions or aside. */
// Header photo and colour block per new page, in the same framed style as the original pages.
const HERO_ART: Record<string, { img: string; hero: string; pop: string }> = {
  '/aba-therapy/in-clinic': { img: '/images/aba-therapy-session.webp', hero: '#c4f1dc', pop: 'var(--sun)' },
  '/aba-therapy/in-home': { img: '/images/kids-hero-Therapy.webp', hero: '#ffe08a', pop: 'var(--coral)' },
  '/aba-therapy/daily-living-skills': { img: '/images/kids-Therapy.webp', hero: '#ddd6ff', pop: 'var(--sun)' },
  '/aba-therapy/parent-coaching': { img: '/images/kids-team.webp', hero: '#ffd3c4', pop: 'var(--grape)' },
  '/autism-diagnosis': { img: '/images/kids-diagnosis.webp', hero: '#c8e7ff', pop: 'var(--coral)' },
  '/referrals': { img: '/images/about-kids.webp', hero: '#bdf0d8', pop: 'var(--grape)' },
  '/resources': { img: '/images/autism-therapy.webp', hero: '#ffe08a', pop: 'var(--sky)' },
  '/areas-we-serve': { img: '/images/hero-main.webp', hero: '#c8e7ff', pop: 'var(--sun)' },
  '/clinical-standards': { img: '/images/kids-aba.webp', hero: '#ddd6ff', pop: 'var(--leaf)' },
  '/es': { img: '/images/hero-main.webp', hero: '#ffe08a', pop: 'var(--coral)' },
  '/es/centro-irving': { img: '/images/about-kids.webp', hero: '#c8e7ff', pop: 'var(--sun)' },
  '/es/terapia-aba': { img: '/images/aba-therapy-session.webp', hero: '#c4f1dc', pop: 'var(--grape)' },
  '/es/terapia-en-casa': { img: '/images/kids-hero-Therapy.webp', hero: '#ffe08a', pop: 'var(--coral)' },
  '/es/seguro-medicaid': { img: '/images/kids-insurance.webp', hero: '#ffe08a', pop: 'var(--grape)' },
  '/es/diagnostico-autismo': { img: '/images/kids-diagnosis.webp', hero: '#c8e7ff', pop: 'var(--coral)' },
  '/es/preguntas-frecuentes': { img: '/images/autism-therapy.webp', hero: '#ddd6ff', pop: 'var(--sun)' },
  '/es/terapia-en-el-centro': { img: '/images/aba-therapy-session.webp', hero: '#c4f1dc', pop: 'var(--sun)' },
  '/es/rutinas-diarias': { img: '/images/kids-Therapy.webp', hero: '#ddd6ff', pop: 'var(--sun)' },
  '/es/sesiones-para-padres': { img: '/images/kids-team.webp', hero: '#ffd3c4', pop: 'var(--grape)' },
  '/es/primeros-90-dias': { img: '/images/kids-hero.webp', hero: '#ffe08a', pop: 'var(--coral)' },
  '/es/nosotros': { img: '/images/about-kids.webp', hero: '#ffd3c4', pop: 'var(--grape)' },
  '/es/referencias': { img: '/images/about-kids.webp', hero: '#bdf0d8', pop: 'var(--grape)' },
  '/es/contacto': { img: '', hero: '#bdf0d8', pop: '' },
  '/es/empleos': { img: '/images/kids-team.webp', hero: '#ddd6ff', pop: 'var(--sun)' },
  '/es/que-es-aba': { img: '/images/kids-aba.webp', hero: '#bdf0d8', pop: 'var(--coral)' },
  '/es/que-es-autismo': { img: '/images/kids-diagnosis.webp', hero: '#ddd6ff', pop: 'var(--sun)' },
  '/es/recursos': { img: '/images/autism-therapy.webp', hero: '#ffe08a', pop: 'var(--sky)' },
  '/es/areas-que-atendemos': { img: '/images/hero-main.webp', hero: '#c8e7ff', pop: 'var(--sun)' },
  '/es/estandares-clinicos': { img: '/images/kids-aba.webp', hero: '#ddd6ff', pop: 'var(--leaf)' },
  '/es/privacidad': { img: '', hero: '#e6f3ff', pop: '' },
  '/es/terminos': { img: '', hero: '#e6f3ff', pop: '' },
  '/es/accesibilidad': { img: '', hero: '#e6f3ff', pop: '' },
};
export const heroToneOf = (path: string) => HERO_ART[path]?.hero;
const HERO_MASCOT: Record<string, 'wave' | 'card' | 'book'> = { '/es': 'wave', '/es/seguro-medicaid': 'card', '/resources': 'book', '/es/recursos': 'book' };

/** Standard page hero: breadcrumbs, the one H1, lead paragraph, actions, and a framed photo like the original pages. */
export function Hero({ path, title, lead, children, aside, reviewed }: { path: string; title: React.ReactNode; lead?: React.ReactNode; children?: React.ReactNode; aside?: React.ReactNode; reviewed?: boolean }) {
  const lang = ROUTE_MAP[path]?.lang ?? 'en';
  const art = HERO_ART[path];
  const main = (
    <div className="hero-copy">
      <Crumbs path={path} />
      <h1>{title}</h1>
      {lead && <div className="hero-lead">{lead}</div>}
      {reviewed && <p className="reviewed"><Clock3 size={16} aria-hidden="true" />{lang === 'es' ? REVIEWED_LINE_ES : REVIEWED_LINE_EN}</p>}
      {children && <div style={{ marginTop: 24 }}>{children}</div>}
    </div>
  );
  const side = aside ?? (art?.img ? (
    <div className="hero-photo" style={{ ['--pop' as string]: art.pop } as React.CSSProperties}>
      <img src={art.img} alt="" width={560} height={560} decoding="async" fetchPriority="high" />
      <AuvieSpot pose={HERO_MASCOT[path] ?? 'wave'} size={170} className="hero-photo__auvie" />
    </div>
  ) : null);
  return (
    <section className="hero">
      <div className="wrap">{side ? <div className="hero-grid">{main}<div>{side}</div></div> : main}</div>
    </section>
  );
}

export function Section({ title, id, children, intro, className = 'section', tone }: { title?: React.ReactNode; id?: string; children?: React.ReactNode; intro?: React.ReactNode; className?: string; tone?: 'white' }) {
  return (
    <section id={id} className={className} style={tone === 'white' ? { background: '#fff' } : undefined} aria-labelledby={title && id ? `${id}-h` : undefined}>
      <div className="wrap">
        {title && <h2 id={id ? `${id}-h` : undefined} style={{ marginBottom: intro ? 10 : 22 }}>{title}</h2>}
        {intro && <div className="hero-lead" style={{ marginTop: 0, marginBottom: 22 }}>{intro}</div>}
        {children}
      </div>
    </section>
  );
}

export function Faqs({ items, title, id = 'faq' }: { items: Faq[]; title: string; id?: string }) {
  return (
    <Section title={title} id={id}>
      <AuvieSpot pose="book" size={140} className="auvie-spot--perch" />
      <div className="faq">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <div className="answer">
              <p>{f.a}</p>
              {f.link && <p style={{ marginTop: 8 }}><Link to={f.link.to}>{f.link.text} →</Link></p>}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** Closing band: black text on Bloop Blue with Call and Get started. */
export function Band({ title, text, lang = 'en', tour, noStart }: { title: string; text?: React.ReactNode; lang?: Lang; tour?: boolean; noStart?: boolean }) {
  return (
    <section className="section-tight" style={{ paddingBottom: 48 }}>
      <div className="wrap">
        <AuvieSpot pose="wave" size={150} className="auvie-spot--band" />
        <div className="band">
          <div>
            <h2>{title.split(/(\(\d{3}\) \d{3}-\d{4})/).map((t, i) => (i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{t}</span> : t))}</h2>
            {text && <p style={{ marginTop: 8 }}>{text}</p>}
          </div>
          <div className="btn-row">
            <CallLink className="btn btn-ink" where="closing-band" lang={lang} />
            {tour ? <TourLink className="btn btn-white" lang={lang} /> : !noStart && <StartLink className="btn btn-white" lang={lang} />}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PlansAccepted({ lang = 'en', compact }: { lang?: Lang; compact?: boolean }) {
  const es = lang === 'es';
  const names = es ? ACCEPTED_PLANS.map((p) => (p === 'Texas Medicaid' ? 'Medicaid de Texas' : p)) : ACCEPTED_PLANS;
  return (
    <div className={compact ? '' : 'card'}>
      {!compact && <h2 style={{ fontSize: '1.5rem', marginBottom: 14 }}>{es ? 'Planes que aceptamos' : 'Plans we accept'}</h2>}
      <ul className="chips" aria-label={es ? 'Planes aceptados' : 'Accepted plans'}>
        {names.map((p) => <li key={p} className="chip chip-green">{p}</li>)}
      </ul>
      <p style={{ marginTop: 14 }}><Link className="prose-link" to={es ? '/es/seguro-medicaid' : '/insurance'}>{es ? 'Ver todos los planes →' : 'See all plans →'}</Link></p>
    </div>
  );
}

export function Reviewed({ lang = 'en' }: { lang?: Lang }) {
  return <p className="reviewed"><Clock3 size={16} aria-hidden="true" />{lang === 'es' ? REVIEWED_LINE_ES : REVIEWED_LINE_EN}</p>;
}

export function Mascot({ className = 'mascot' }: { className?: string }) {
  return <img src={MASCOT_PATH} alt="Auvie, the Auvia mascot, a curious little explorer" width={420} height={444} className={className} loading="lazy" decoding="async" />;
}

/** Card linking to a page; used for program and resource lists. */
export function LinkCard({ to, title, children, tone, scene }: { to: string; title: string; children?: React.ReactNode; tone?: 'yellow' | 'green' | 'pink' | 'sky'; scene?: SceneName }) {
  return (
    <Link to={to} className={`card ${tone ? `card-${tone}` : ''}`} style={{ display: 'block', textDecoration: 'none' }}>
      {scene && <Scene name={scene} />}
      <h3>{title} <span aria-hidden="true">→</span></h3>
      {children && <p>{children}</p>}
    </Link>
  );
}

/** Blog posts go live on their publish date (Jan 15 and Jan 29, 2027). Dev and review previews show them early. */
export function postIsLive(path: string) {
  const m = ROUTE_MAP[path];
  return !!m && (isPublished(m) || import.meta.env.DEV || REVIEW_MODE);
}
