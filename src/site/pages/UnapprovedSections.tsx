import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle } from 'lucide-react';
import { Seo, Hero } from '../ui';
import { ReviewModeContext } from '../review';
import { Home } from '../../pages/Home';
import { WhatIsABA } from '../../pages/WhatIsABA';
import { WhatIsAutism } from '../../pages/WhatIsAutism';
import { Careers } from '../../pages/Careers';
import { ParentHelpCenter } from '../../pages/ParentHelpCenter';
import { ParentGuide } from '../../pages/ParentGuide';
import { LocationDetail } from '../../pages/LocationDetail';

// Internal review page (noindex, not in the sitemap, not linked from the site). Each block below is the page's own
// code rendered in "unapproved" mode, so the sections keep their exact design until Auvia approves or drops them.
const SOURCES: { id: string; page: string; live: string; styleRoute: string; Component: React.ComponentType; sections: string[] }[] = [
  { id: 'home', page: 'Home', live: '/', styleRoute: '/', Component: Home, sections: ['Celebrate Your Big Moments (developmental timeline)', 'Auvia Parent Newsletter (email signup)'] },
  { id: 'what-is-aba', page: 'What is ABA therapy', live: '/what-is-aba', styleRoute: '/what-is-aba', Component: WhatIsABA, sections: ['A-B-C cards (Antecedent, Behavior, Consequence)', '7 Dimensions of ABA', 'Skills grid (Communication & Language, Social Interaction…)', 'Quote sticker “Practice at home helps build a foundation for life.”', 'Life-skills chips (Potty Training, Basic Chores…)', 'Clinical references'] },
  { id: 'what-is-autism', page: 'Understanding autism', live: '/what-is-autism', styleRoute: '/what-is-autism', Component: WhatIsAutism, sections: ['Social communication, sensory processing and DSM-5 support levels (deep dive)', 'Early-signs checklist chips', '“Early Intervention Matters” sticker', 'Note on person-first language', 'Quote “You don’t have to navigate diagnostic waitlists alone.”', '“Clinical Diagnostic Referral Network” sticker', 'Clinical references'] },
  { id: 'careers', page: 'Careers', live: '/careers', styleRoute: '/careers', Component: Careers, sections: ['Our Culture is Rooted in Our Values', 'A Warm Career Path (send your resume)'] },
  { id: 'faq', page: 'Parent FAQ', live: '/faq', styleRoute: '/parent-help-center', Component: ParentHelpCenter, sections: ['Resource cards (01–04)', 'What is Autism Like? / What is ABA Therapy Like?', 'What to expect in your first 90 days (featured guide)', 'Subtitle “Quick answers to help you navigate your options.”'] },
  { id: 'first-90-days', page: 'Your first 90 days', live: '/first-90-days', styleRoute: '/parent-guide', Component: ParentGuide, sections: ['Your Preparation Checklists', '5 tips for your first months', 'Frequently Asked Questions'] },
  { id: 'irving', page: 'Irving center', live: '/irving-aba-center', styleRoute: '/locations/irving-tx', Component: LocationDetail, sections: ['Frequently Asked Questions'] },
];

const block = (id: string, page: string, live: string, sections: string[]) => (
  <div className="card card-yellow unapproved-head" id={id}>
    <h2 style={{ fontSize: '1.6rem' }}>{page}</h2>
    <p>Removed from <Link className="prose-link" to={live}>{live}</Link>. Waiting for approval:</p>
    <ul className="ticks" style={{ marginTop: 10 }}>{sections.map((s) => <li key={s}>{s}</li>)}</ul>
  </div>
);

export function UnapprovedSections() {
  const stop = (e: React.FormEvent) => { e.preventDefault(); e.stopPropagation(); };
  return (
    <>
      <Seo path="/unapproved-sections" />
      <Hero path="/unapproved-sections" title="Unapproved sections"
        lead={<p>Sections that are not in the approved Content Review (Doctor Marketing, Dec 16, 2026). They are hidden on the live site and kept here with their exact design until Auvia approves or removes them. This page is not linked from the site and is hidden from search engines. Forms on this page do not send anything.</p>}>
        <ul className="chips">
          {SOURCES.map((s) => <li key={s.id}><a className="chip" href={`#${s.id}`}>{s.page}</a></li>)}
          <li><a className="chip" href="#site-wide">Footer, Terms, Accessibility</a></li>
        </ul>
      </Hero>

      {SOURCES.map(({ id, page, live, styleRoute, Component, sections }) => (
        <section key={id} className="unapproved-source">
          <div className="wrap">{block(id, page, live, sections)}</div>
          <ReviewModeContext.Provider value="unapproved">
            {/* The page's own route styles apply inside this frame, as on the live page. */}
            <main className="unapproved-preview" data-route={styleRoute} onSubmitCapture={stop} aria-label={`Unapproved sections from ${page}`}>
              <Component />
            </main>
          </ReviewModeContext.Provider>
        </section>
      ))}

      <section className="unapproved-source" id="site-wide">
        <div className="wrap">
          {block('site-wide-head', 'Footer, Terms and Accessibility', '/terms', ['Footer tagline', 'Terms badge “HIPAA Compliant · Licensed Professionals · Texas Regulated”', 'Accessibility badge “WCAG 2.1 Level AA · Section 508 · ADA Compliant”'])}
          <div className="card" style={{ marginTop: 24, display: 'grid', gap: 20 }}>
            <div>
              <h3>Footer tagline (English and Spanish)</h3>
              <p className="text-brand-sage text-sm leading-relaxed max-w-xs font-medium">A warm, playful sanctuary where clinical excellence meets the joy of childhood.</p>
              <p className="text-brand-sage text-sm leading-relaxed max-w-xs font-medium" lang="es">Un lugar cálido y divertido donde la excelencia clínica se une a la alegría de la infancia.</p>
            </div>
            <div>
              <h3>Terms of Service badge</h3>
              <div className="legal-badge mt-6 inline-flex items-center gap-3 bg-brand-mint/20 px-5 py-3 rounded-2xl">
                <Shield strokeWidth={1.75} aria-hidden="true" size={16} className="text-brand-teal" />
                <span className="text-sm font-bold text-brand-teal">HIPAA Compliant · Licensed Professionals · Texas Regulated</span>
              </div>
            </div>
            <div>
              <h3>Accessibility badge</h3>
              <div className="legal-badge mt-6 inline-flex items-center gap-3 bg-brand-mint/20 px-5 py-3 rounded-2xl">
                <CheckCircle strokeWidth={1.75} aria-hidden="true" size={16} className="text-brand-teal" />
                <span className="text-sm font-bold text-brand-teal">WCAG 2.1 Level AA · Section 508 · ADA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
