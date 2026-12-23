import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { heroToneOf } from './ui';
// Existing pages (current design, approved copy)
import { Home } from '../pages/Home';
import { Services } from '../pages/Services';
import { About } from '../pages/About';
import { Careers } from '../pages/Careers';
import { Contact } from '../pages/Contact';
import { Insurance } from '../pages/Insurance';
import { WhatIsABA } from '../pages/WhatIsABA';
import { WhatIsAutism } from '../pages/WhatIsAutism';
import { LocationDetail } from '../pages/LocationDetail';
import { ParentHelpCenter } from '../pages/ParentHelpCenter';
import { ParentGuide } from '../pages/ParentGuide';
import { PrivacyPolicy } from '../pages/PrivacyPolicy';
import { Terms } from '../pages/Terms';
import { Accessibility } from '../pages/Accessibility';
// Pages added from the Doctor Marketing handoff, styled in the current design
import { InClinic, InHome, DailyLiving, ParentCoaching } from './pages/ServicesEn';
import { GetStarted } from './pages/StartEn';
import { AutismDiagnosis, Referrals, Resources, AreasWeServe, ClinicalStandards } from './pages/InfoEn';
import { HomeEs, CentroIrving, TerapiaAba, TerapiaEnCasa, SeguroMedicaid, ComoEmpezar, DiagnosticoAutismo, PreguntasFrecuentes } from './pages/SpanishPages';
import { BlogMedicaidEn, BlogMedicaidEs, BlogDiagnosisEn, BlogDiagnosisEs } from './pages/Blog';
import { NotFoundSite } from './pages/NotFoundSite';
import { UnapprovedSections } from './pages/UnapprovedSections';
import { EnElCentro, RutinasDiarias, SesionesPadres, Primeros90, Nosotros, Referencias, Contacto, Empleos, QueEsAba, QueEsAutismo, Recursos, AreasAtendemos, EstandaresClinicos, Privacidad, Terminos, Accesibilidad } from './pages/SpanishMore';

// Old URLs (redirect map, Content Review Dec 16, 2026). Vercel serves these as 301s; the router covers in-app links.
export const LEGACY_REDIRECTS: [string, string][] = [
  ['/services', '/aba-therapy'],
  ['/locations', '/irving-aba-center'],
  ['/locations/:slug', '/irving-aba-center'],
  ['/parent-help-center', '/faq'],
  ['/insurance-by-state', '/insurance'],
  ['/insurance-financial-assistance', '/insurance'],
  ['/parent-guide', '/first-90-days'],
  ['/home', '/'],
  ['/home-based', '/aba-therapy/in-home'],
];

// Wrapper for the added pages: sets the header colour block that vibrant.css paints behind the first section.
function P({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const tone = heroToneOf(pathname);
  return <div className="site-page" style={tone ? ({ ['--route-hero' as string]: tone } as React.CSSProperties) : undefined}>{children}</div>;
}

/** Every public page. Imported eagerly so the prerendered HTML and the first client render match. */
export function SiteRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/aba-therapy" element={<Services />} />
      <Route path="/irving-aba-center" element={<LocationDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/insurance" element={<Insurance />} />
      <Route path="/what-is-aba" element={<WhatIsABA />} />
      <Route path="/what-is-autism" element={<WhatIsAutism />} />
      <Route path="/faq" element={<ParentHelpCenter />} />
      <Route path="/first-90-days" element={<ParentGuide />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/accessibility" element={<Accessibility />} />

      <Route path="/aba-therapy/in-clinic" element={<P><InClinic /></P>} />
      <Route path="/aba-therapy/in-home" element={<P><InHome /></P>} />
      <Route path="/aba-therapy/daily-living-skills" element={<P><DailyLiving /></P>} />
      <Route path="/aba-therapy/parent-coaching" element={<P><ParentCoaching /></P>} />
      <Route path="/get-started" element={<P><GetStarted /></P>} />
      <Route path="/autism-diagnosis" element={<P><AutismDiagnosis /></P>} />
      <Route path="/referrals" element={<P><Referrals /></P>} />
      <Route path="/resources" element={<P><Resources /></P>} />
      <Route path="/areas-we-serve" element={<P><AreasWeServe /></P>} />
      <Route path="/clinical-standards" element={<P><ClinicalStandards /></P>} />
      <Route path="/blog/texas-medicaid-aba-therapy" element={<P><BlogMedicaidEn /></P>} />
      <Route path="/blog/after-autism-diagnosis-next-steps" element={<P><BlogDiagnosisEn /></P>} />

      <Route path="/unapproved-sections" element={<P><UnapprovedSections /></P>} />
      <Route path="/es" element={<P><HomeEs /></P>} />
      <Route path="/es/centro-irving" element={<P><CentroIrving /></P>} />
      <Route path="/es/terapia-aba" element={<P><TerapiaAba /></P>} />
      <Route path="/es/terapia-en-casa" element={<P><TerapiaEnCasa /></P>} />
      <Route path="/es/seguro-medicaid" element={<P><SeguroMedicaid /></P>} />
      <Route path="/es/como-empezar" element={<P><ComoEmpezar /></P>} />
      <Route path="/es/diagnostico-autismo" element={<P><DiagnosticoAutismo /></P>} />
      <Route path="/es/preguntas-frecuentes" element={<P><PreguntasFrecuentes /></P>} />
      <Route path="/es/terapia-en-el-centro" element={<P><EnElCentro /></P>} />
      <Route path="/es/rutinas-diarias" element={<P><RutinasDiarias /></P>} />
      <Route path="/es/sesiones-para-padres" element={<P><SesionesPadres /></P>} />
      <Route path="/es/primeros-90-dias" element={<P><Primeros90 /></P>} />
      <Route path="/es/nosotros" element={<P><Nosotros /></P>} />
      <Route path="/es/referencias" element={<P><Referencias /></P>} />
      <Route path="/es/contacto" element={<P><Contacto /></P>} />
      <Route path="/es/empleos" element={<P><Empleos /></P>} />
      <Route path="/es/que-es-aba" element={<P><QueEsAba /></P>} />
      <Route path="/es/que-es-autismo" element={<P><QueEsAutismo /></P>} />
      <Route path="/es/recursos" element={<P><Recursos /></P>} />
      <Route path="/es/areas-que-atendemos" element={<P><AreasAtendemos /></P>} />
      <Route path="/es/estandares-clinicos" element={<P><EstandaresClinicos /></P>} />
      <Route path="/es/privacidad" element={<P><Privacidad /></P>} />
      <Route path="/es/terminos" element={<P><Terminos /></P>} />
      <Route path="/es/accesibilidad" element={<P><Accesibilidad /></P>} />
      <Route path="/es/blog/medicaid-texas-terapia-aba" element={<P><BlogMedicaidEs /></P>} />
      <Route path="/es/blog/despues-del-diagnostico-de-autismo" element={<P><BlogDiagnosisEs /></P>} />

      <Route path="/services" element={<Navigate to="/aba-therapy" replace />} />
      <Route path="/locations" element={<Navigate to="/irving-aba-center" replace />} />
      <Route path="/locations/:slug" element={<Navigate to="/irving-aba-center" replace />} />
      <Route path="/parent-help-center" element={<Navigate to="/faq" replace />} />
      <Route path="/insurance-by-state" element={<Navigate to="/insurance" replace />} />
      <Route path="/insurance-financial-assistance" element={<Navigate to="/insurance" replace />} />
      <Route path="/parent-guide" element={<Navigate to="/first-90-days" replace />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="/home-based" element={<Navigate to="/aba-therapy/in-home" replace />} />
      <Route path="*" element={<P><NotFoundSite /></P>} />
    </Routes>
  );
}

// Existing pages moved to new addresses keep the styles written for their old address.
const STYLE_ROUTE: Record<string, string> = {
  '/aba-therapy': '/services',
  '/irving-aba-center': '/locations/irving-tx',
  '/faq': '/parent-help-center',
  '/first-90-days': '/parent-guide',
};
export const styleRouteOf = (pathname: string) => STYLE_ROUTE[pathname] ?? pathname;
