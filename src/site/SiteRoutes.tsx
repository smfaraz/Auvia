import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { heroToneOf } from './ui';
import { ROUTE_MAP } from './routes';
import { page, type PageComponent } from './page';
import { NotFoundSite } from './pages/NotFoundSite';

// Each page's code is its own download.
const loadHome = () => import('../pages/Home');
const Home = page(loadHome, 'Home');
const loadServices = () => import('../pages/Services');
const Services = page(loadServices, 'Services');
const loadAbout = () => import('../pages/About');
const About = page(loadAbout, 'About');
const loadCareers = () => import('../pages/Careers');
const Careers = page(loadCareers, 'Careers');
const loadContact = () => import('../pages/Contact');
const Contact = page(loadContact, 'Contact');
const loadInsurance = () => import('../pages/Insurance');
const Insurance = page(loadInsurance, 'Insurance');
const loadWhatIsABA = () => import('../pages/WhatIsABA');
const WhatIsABA = page(loadWhatIsABA, 'WhatIsABA');
const loadWhatIsAutism = () => import('../pages/WhatIsAutism');
const WhatIsAutism = page(loadWhatIsAutism, 'WhatIsAutism');
const loadLocationDetail = () => import('../pages/LocationDetail');
const LocationDetail = page(loadLocationDetail, 'LocationDetail');
const loadParentHelpCenter = () => import('../pages/ParentHelpCenter');
const ParentHelpCenter = page(loadParentHelpCenter, 'ParentHelpCenter');
const loadParentGuide = () => import('../pages/ParentGuide');
const ParentGuide = page(loadParentGuide, 'ParentGuide');
const loadPrivacyPolicy = () => import('../pages/PrivacyPolicy');
const PrivacyPolicy = page(loadPrivacyPolicy, 'PrivacyPolicy');
const loadTerms = () => import('../pages/Terms');
const Terms = page(loadTerms, 'Terms');
const loadAccessibility = () => import('../pages/Accessibility');
const Accessibility = page(loadAccessibility, 'Accessibility');
const loadServicesEn = () => import('./pages/ServicesEn');
const InClinic = page(loadServicesEn, 'InClinic');
const InHome = page(loadServicesEn, 'InHome');
const DailyLiving = page(loadServicesEn, 'DailyLiving');
const ParentCoaching = page(loadServicesEn, 'ParentCoaching');
const loadStartEn = () => import('./pages/StartEn');
const GetStarted = page(loadStartEn, 'GetStarted');
const loadInfoEn = () => import('./pages/InfoEn');
const AutismDiagnosis = page(loadInfoEn, 'AutismDiagnosis');
const Referrals = page(loadInfoEn, 'Referrals');
const Resources = page(loadInfoEn, 'Resources');
const AreasWeServe = page(loadInfoEn, 'AreasWeServe');
const ClinicalStandards = page(loadInfoEn, 'ClinicalStandards');
const loadSpanishPages = () => import('./pages/SpanishPages');
const HomeEs = page(() => import('./i18n/es/Home'), 'HomeEs');
const CentroIrving = page(() => import('./i18n/es/LocationDetail'), 'CentroIrving');
const TerapiaAba = page(() => import('./i18n/es/Services'), 'TerapiaAba');
const TerapiaEnCasa = page(loadSpanishPages, 'TerapiaEnCasa');
const SeguroMedicaid = page(() => import('./i18n/es/Insurance'), 'SeguroMedicaid');
const ComoEmpezar = page(loadSpanishPages, 'ComoEmpezar');
const DiagnosticoAutismo = page(loadSpanishPages, 'DiagnosticoAutismo');
const PreguntasFrecuentes = page(() => import('./i18n/es/ParentHelpCenter'), 'PreguntasFrecuentes');
const loadBlog = () => import('./pages/Blog');
const BlogMedicaidEn = page(loadBlog, 'BlogMedicaidEn');
const BlogMedicaidEs = page(loadBlog, 'BlogMedicaidEs');
const BlogDiagnosisEn = page(loadBlog, 'BlogDiagnosisEn');
const BlogDiagnosisEs = page(loadBlog, 'BlogDiagnosisEs');
const loadUnapprovedSections = () => import('./pages/UnapprovedSections');
const UnapprovedSections = page(loadUnapprovedSections, 'UnapprovedSections');
const loadSpanishMore = () => import('./pages/SpanishMore');
const EnElCentro = page(loadSpanishMore, 'EnElCentro');
const RutinasDiarias = page(loadSpanishMore, 'RutinasDiarias');
const SesionesPadres = page(loadSpanishMore, 'SesionesPadres');
const Primeros90 = page(() => import('./i18n/es/ParentGuide'), 'Primeros90');
const Nosotros = page(() => import('./i18n/es/About'), 'Nosotros');
const Referencias = page(loadSpanishMore, 'Referencias');
const Contacto = page(() => import('./i18n/es/Contact'), 'Contacto');
const Empleos = page(() => import('./i18n/es/Careers'), 'Empleos');
const QueEsAba = page(() => import('./i18n/es/WhatIsABA'), 'QueEsAba');
const QueEsAutismo = page(() => import('./i18n/es/WhatIsAutism'), 'QueEsAutismo');
const Recursos = page(loadSpanishMore, 'Recursos');
const AreasAtendemos = page(loadSpanishMore, 'AreasAtendemos');
const EstandaresClinicos = page(loadSpanishMore, 'EstandaresClinicos');
const Privacidad = page(() => import('./i18n/es/Legal'), 'Privacidad');
const Terminos = page(() => import('./i18n/es/Legal'), 'Terminos');
const Accesibilidad = page(() => import('./i18n/es/Legal'), 'Accesibilidad');

// Address, page, and whether it uses the wrapper for pages added from the Doctor Marketing handoff.
const PAGES: [path: string, Page: PageComponent, wrapped?: boolean][] = [
  ['/', Home],
  ['/aba-therapy', Services],
  ['/irving-aba-center', LocationDetail],
  ['/about', About],
  ['/careers', Careers],
  ['/contact', Contact],
  ['/insurance', Insurance],
  ['/what-is-aba', WhatIsABA],
  ['/what-is-autism', WhatIsAutism],
  ['/faq', ParentHelpCenter],
  ['/first-90-days', ParentGuide],
  ['/privacy', PrivacyPolicy],
  ['/terms', Terms],
  ['/accessibility', Accessibility],
  ['/aba-therapy/in-clinic', InClinic, true],
  ['/aba-therapy/in-home', InHome, true],
  ['/aba-therapy/daily-living-skills', DailyLiving, true],
  ['/aba-therapy/parent-coaching', ParentCoaching, true],
  ['/get-started', GetStarted, true],
  ['/autism-diagnosis', AutismDiagnosis, true],
  ['/referrals', Referrals, true],
  ['/resources', Resources, true],
  ['/areas-we-serve', AreasWeServe, true],
  ['/clinical-standards', ClinicalStandards, true],
  ['/blog/texas-medicaid-aba-therapy', BlogMedicaidEn, true],
  ['/blog/after-autism-diagnosis-next-steps', BlogDiagnosisEn, true],
  ['/unapproved-sections', UnapprovedSections, true],
  ['/es', HomeEs],
  ['/es/centro-irving', CentroIrving],
  ['/es/terapia-aba', TerapiaAba],
  ['/es/terapia-en-casa', TerapiaEnCasa, true],
  ['/es/seguro-medicaid', SeguroMedicaid],
  ['/es/como-empezar', ComoEmpezar, true],
  ['/es/diagnostico-autismo', DiagnosticoAutismo, true],
  ['/es/preguntas-frecuentes', PreguntasFrecuentes],
  ['/es/terapia-en-el-centro', EnElCentro, true],
  ['/es/rutinas-diarias', RutinasDiarias, true],
  ['/es/sesiones-para-padres', SesionesPadres, true],
  ['/es/primeros-90-dias', Primeros90],
  ['/es/nosotros', Nosotros],
  ['/es/referencias', Referencias, true],
  ['/es/contacto', Contacto],
  ['/es/empleos', Empleos],
  ['/es/que-es-aba', QueEsAba],
  ['/es/que-es-autismo', QueEsAutismo],
  ['/es/recursos', Recursos, true],
  ['/es/areas-que-atendemos', AreasAtendemos, true],
  ['/es/estandares-clinicos', EstandaresClinicos, true],
  ['/es/privacidad', Privacidad],
  ['/es/terminos', Terminos],
  ['/es/accesibilidad', Accesibilidad],
  ['/es/blog/medicaid-texas-terapia-aba', BlogMedicaidEs, true],
  ['/es/blog/despues-del-diagnostico-de-autismo', BlogDiagnosisEs, true],
];

export const cleanPath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';
/** Downloads one page's code ahead of time. */
export const preloadPage = async (pathname: string) => { await PAGES.find(([p]) => p === cleanPath(pathname))?.[1].preload(); };
export const preloadAllPages = () => Promise.all(PAGES.map(([, Page]) => Page.preload()));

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

/** Every public page. */
export function SiteRoutes() {
  return (
    <Routes>
      {PAGES.map(([path, Page, wrapped]) => <React.Fragment key={path}><Route path={path} element={wrapped ? <P><Page /></P> : <Page />} /></React.Fragment>)}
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
// Spanish versions of the original pages are the same page, so they use its styles too.
const SAME_PAGE = new Set(['/', '/aba-therapy', '/irving-aba-center', '/about', '/careers', '/contact', '/insurance', '/what-is-aba', '/what-is-autism', '/faq', '/first-90-days', '/privacy', '/terms', '/accessibility']);
export const styleRouteOf = (pathname: string) => {
  const twin = ROUTE_MAP[pathname]?.lang === 'es' ? ROUTE_MAP[pathname].twin : undefined;
  const page = twin && SAME_PAGE.has(twin) ? twin : pathname;
  return STYLE_ROUTE[page] ?? page;
};
