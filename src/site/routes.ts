// Page registry: URL, title tag, meta description, language twin, breadcrumb names and schema.
// Used by the client <Seo> component and by prerender.js, so the HTML that crawlers receive matches the app.
import { ADDRESS, EMAIL, GEO, LOGO_PATH, NAME, PHONE, REGION, REVIEWED_DATE_ISO, SITE_URL, STREET, CITY, ZIP } from './facts';
import * as F from './faqs';
import type { Faq } from './faqs';

export type Lang = 'en' | 'es';
export type SchemaKind = 'clinic' | 'inHomeService' | 'medical' | 'jobs' | 'article';
export type RouteMeta = {
  path: string;
  lang: Lang;
  title: string;
  description: string;
  twin?: string;
  crumbs: string[]; // names after Home/Inicio; the last one is this page
  parents?: string[]; // paths for intermediate crumbs
  faqs?: Faq[];
  schema?: SchemaKind[];
  article?: { headline: string; datePublished: string; image: string };
  noindex?: boolean;
};

export const BLOG_DATES = { medicaid: '2027-01-15', diagnosis: '2027-01-29' } as const;

export const ROUTES: RouteMeta[] = [
  { path: '/', lang: 'en', title: 'ABA Therapy in Irving, TX | Auvia Behavior Centers', description: 'ABA therapy for children with autism in Las Colinas, Irving. Medicaid welcome, BCBA parent coaching, in-clinic and in-home care. Call (945) 758-1087.', twin: '/es', crumbs: [], faqs: F.homeFaqs, schema: ['clinic'] },
  { path: '/irving-aba-center', lang: 'en', title: 'Autism Therapy Center in Las Colinas, Irving | Auvia', description: 'Visit Auvia’s ABA center at 3100 Premier Dr, Suite 208, Irving. Programs for ages 18 months to 16 years. Book a tour.', twin: '/es/centro-irving', crumbs: ['Irving center'], schema: ['clinic'] },
  { path: '/aba-therapy', lang: 'en', title: 'ABA Therapy for Children in Irving | Auvia', description: 'Play-based ABA therapy planned by BCBAs: in-clinic, in-home, daily living skills and parent coaching in Irving, TX.', twin: '/es/terapia-aba', crumbs: ['ABA therapy'] },
  { path: '/aba-therapy/in-clinic', lang: 'en', twin: '/es/terapia-en-el-centro', title: 'Center-Based ABA Therapy in Irving, TX | Auvia', description: 'One-on-one ABA therapy for ages 18 months to 10 years at our Las Colinas center, with BCBA supervision and peer play.', crumbs: ['ABA therapy', 'In-clinic ABA'], parents: ['/aba-therapy'], faqs: F.inClinicFaqs },
  { path: '/aba-therapy/in-home', lang: 'en', title: 'In-Home ABA Therapy in Irving & Dallas | Auvia', description: 'ABA therapy in your home for ages 18 months to 16 years, built into real family routines. Medicaid accepted.', twin: '/es/terapia-en-casa', crumbs: ['ABA therapy', 'In-home ABA'], parents: ['/aba-therapy'], faqs: F.inHomeFaqs, schema: ['inHomeService'] },
  { path: '/aba-therapy/daily-living-skills', lang: 'en', twin: '/es/rutinas-diarias', title: 'Daily Living Skills for Children with Autism | Auvia', description: 'Help with potty training, dressing, hygiene and bedtime routines, planned by a BCBA. Irving, TX.', crumbs: ['ABA therapy', 'Daily living skills'], parents: ['/aba-therapy'], faqs: F.dailyLivingFaqs },
  { path: '/aba-therapy/parent-coaching', lang: 'en', twin: '/es/sesiones-para-padres', title: 'ABA Parent Coaching with a BCBA | Auvia Irving', description: 'Every Auvia plan includes BCBA parent coaching, with practical strategies for home.', crumbs: ['ABA therapy', 'Parent coaching'], parents: ['/aba-therapy'], faqs: F.parentCoachingFaqs },
  { path: '/insurance', lang: 'en', title: 'ABA Therapy Insurance & Medicaid in Texas | Auvia', description: 'We accept Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative, and check your benefits for free.', twin: '/es/seguro-medicaid', crumbs: ['Insurance and Medicaid'] },
  { path: '/get-started', lang: 'en', title: 'How to Start ABA Therapy | Auvia Irving', description: 'Four simple steps to start ABA therapy at Auvia in Irving: reach out, benefits check, tour and your child’s plan.', twin: '/es/como-empezar', crumbs: ['Get started'] },
  { path: '/autism-diagnosis', lang: 'en', title: 'Getting an Autism Diagnosis Near Irving, TX | Auvia', description: 'How to get an autism evaluation in the Irving and Dallas area, including with Medicaid, and what to ask.', twin: '/es/diagnostico-autismo', crumbs: ['Getting an autism diagnosis'], schema: ['medical'] },
  { path: '/first-90-days', lang: 'en', twin: '/es/primeros-90-dias', title: 'Your Child’s First 90 Days of ABA Therapy | Auvia', description: 'What to expect week by week in your child’s first 90 days of ABA therapy at Auvia in Irving, and how you take part.', crumbs: ['Your first 90 days'] },
  { path: '/faq', lang: 'en', title: 'ABA Therapy FAQ for Parents | Auvia Irving', description: 'Answers on ages, Medicaid, diagnosis, hours and getting started with ABA therapy at Auvia in Irving.', twin: '/es/preguntas-frecuentes', crumbs: ['Parent FAQ'], faqs: F.siteFaqs },
  { path: '/about', lang: 'en', twin: '/es/nosotros', title: 'About Auvia Behavior Centers | ABA Therapy in Irving', description: 'Auvia makes it simple for Irving families to start ABA therapy, whatever their insurance or the language they speak at home.', crumbs: ['About'] },
  { path: '/referrals', lang: 'en', twin: '/es/referencias', title: 'Refer a Family for ABA Therapy in Irving | Auvia', description: 'For pediatricians, evaluators and schools near Irving: refer a family to Auvia. We confirm every referral within 24 hours on business days.', crumbs: ['For doctors and referral partners'] },
  { path: '/contact', lang: 'en', twin: '/es/contacto', title: 'Contact Auvia Behavior Centers | Irving, TX', description: 'Call (945) 758-1087 or visit 3100 Premier Dr, Suite 208, Irving. Open Monday to Friday, 8 AM to 4:30 PM. Se habla español.', crumbs: ['Contact'] },
  { path: '/careers', lang: 'en', twin: '/es/empleos', title: 'BCBA, RBT & Behavior Technician Jobs in Irving | Auvia', description: 'Join Auvia’s ABA team in Las Colinas, Irving. Now hiring BCBAs, RBTs and behavior technicians. Bilingual applicants encouraged.', crumbs: ['Careers'], schema: ['jobs'] },
  { path: '/what-is-aba', lang: 'en', twin: '/es/que-es-aba', title: 'What Is ABA Therapy? A Parent’s Guide | Auvia', description: 'How ABA therapy works, who provides it, what sessions look like and how it is covered, explained for parents in Irving, TX.', crumbs: ['Parent resources', 'What is ABA therapy'], parents: ['/resources'], faqs: F.whatIsAbaFaqs, schema: ['medical'] },
  { path: '/what-is-autism', lang: 'en', twin: '/es/que-es-autismo', title: 'Signs of Autism in Toddlers & Next Steps | Auvia', description: 'Common signs of autism, when pediatricians screen, how diagnosis works and where to find support near Irving, TX.', crumbs: ['Parent resources', 'Understanding autism'], parents: ['/resources'], faqs: F.whatIsAutismFaqs, schema: ['medical'] },
  { path: '/resources', lang: 'en', twin: '/es/recursos', title: 'Autism & ABA Resources for Parents | Auvia Irving', description: 'Guides for Irving families: what ABA is, signs of autism, getting a diagnosis, insurance, first steps and articles in English and Spanish.', crumbs: ['Parent resources'] },
  { path: '/areas-we-serve', lang: 'en', twin: '/es/areas-que-atendemos', title: 'ABA Therapy Near Irving, Coppell & Farmers Branch | Auvia', description: 'ABA therapy at our Las Colinas center and in-home ABA within about 10 miles: Irving, Coppell, Farmers Branch and nearby cities.', crumbs: ['Areas we serve'] },
  { path: '/clinical-standards', lang: 'en', twin: '/es/estandares-clinicos', title: 'Our Clinical Standards | Auvia Behavior Centers', description: 'BCBA-led plans, the BACB ethics code, privacy and how Auvia reviews the information on this website.', crumbs: ['Clinical standards'], schema: ['medical'] },
  // Blog
  { path: '/blog/texas-medicaid-aba-therapy', lang: 'en', title: 'Does Texas Medicaid Cover ABA Therapy? | Auvia', description: 'Yes, Texas Medicaid covers ABA therapy for eligible children and youth under 21. What you need, how authorization works and how to start in Irving.', twin: '/es/blog/medicaid-texas-terapia-aba', crumbs: ['Parent resources', 'Does Texas Medicaid Cover ABA Therapy?'], parents: ['/resources'], schema: ['article'], article: { headline: 'Does Texas Medicaid Cover ABA Therapy? A Parent’s Guide', datePublished: BLOG_DATES.medicaid, image: '/images/blog/texas-medicaid-aba-therapy.webp' } },
  { path: '/blog/after-autism-diagnosis-next-steps', lang: 'en', title: 'Just Diagnosed With Autism? 7 Next Steps | Auvia', description: 'A clear, calm checklist for parents after an autism diagnosis: the report, insurance, therapy options, ECI, school support and care for yourself.', twin: '/es/blog/despues-del-diagnostico-de-autismo', crumbs: ['Parent resources', 'Just diagnosed with autism? 7 next steps'], parents: ['/resources'], schema: ['article'], article: { headline: 'Your Child Was Just Diagnosed With Autism: 7 Next Steps', datePublished: BLOG_DATES.diagnosis, image: '/images/blog/after-autism-diagnosis-next-steps.webp' } },
  // Spanish
  { path: '/es', lang: 'es', title: 'Terapia ABA en Irving con Medicaid | Auvia', description: 'Terapia ABA para niños con autismo en Las Colinas, Irving. Aceptamos Medicaid de Texas y le atendemos en español. Llame al (945) 758-1087.', twin: '/', crumbs: [], schema: ['clinic'] },
  { path: '/es/centro-irving', lang: 'es', title: 'Centro de terapia ABA en Las Colinas, Irving | Auvia', description: 'Visite el centro ABA de Auvia en 3100 Premier Dr, Suite 208, Irving. Programas para niños de 18 meses a 16 años. Agende una visita.', twin: '/irving-aba-center', crumbs: ['Centro de Irving'], schema: ['clinic'] },
  { path: '/es/terapia-aba', lang: 'es', title: 'Terapia ABA para niños en Irving, TX | Auvia', description: 'Terapia ABA basada en el juego y planeada por un BCBA: en el centro, en casa, rutinas diarias y sesiones para padres en Irving.', twin: '/aba-therapy', crumbs: ['Terapia ABA'] },
  { path: '/es/terapia-en-casa', lang: 'es', title: 'Terapia ABA en casa en Irving y Dallas | Auvia', description: 'Terapia ABA en su hogar para niños de 18 meses a 16 años, de 8 a. m. a 8 p. m. todos los días. Aceptamos Medicaid de Texas. Irving y alrededores.', twin: '/aba-therapy/in-home', crumbs: ['Terapia ABA', 'Terapia en casa'], parents: ['/es/terapia-aba'], faqs: F.inHomeFaqsEs, schema: ['inHomeService'] },
  { path: '/es/seguro-medicaid', lang: 'es', title: 'Seguro y Medicaid para terapia ABA en Texas | Auvia', description: 'Aceptamos Medicaid de Texas, BCBS Medicaid, BCBS, Aetna y Curative, y revisamos sus beneficios sin costo. Llame al (945) 758-1087.', twin: '/insurance', crumbs: ['Seguro y Medicaid'] },
  { path: '/es/como-empezar', lang: 'es', title: 'Cómo empezar la terapia ABA | Auvia Irving', description: 'Cuatro pasos para empezar la terapia ABA en Auvia, Irving: contáctenos, revisión de beneficios, visita con evaluación y el plan de su hijo.', twin: '/get-started', crumbs: ['Cómo empezar'] },
  { path: '/es/diagnostico-autismo', lang: 'es', title: 'Cómo obtener un diagnóstico de autismo en Irving | Auvia', description: 'Cómo pedir una evaluación de autismo cerca de Irving y Dallas, incluso con Medicaid y en español, y qué preguntar al evaluador.', twin: '/autism-diagnosis', crumbs: ['Diagnóstico de autismo'], schema: ['medical'] },
  { path: '/es/preguntas-frecuentes', lang: 'es', title: 'Preguntas frecuentes sobre terapia ABA | Auvia Irving', description: 'Respuestas sobre edades, Medicaid, diagnóstico, horario y cómo empezar la terapia ABA en Auvia, en Las Colinas, Irving.', twin: '/faq', crumbs: ['Preguntas frecuentes'], faqs: F.siteFaqsEs },
  { path: '/es/blog/medicaid-texas-terapia-aba', lang: 'es', title: '¿Medicaid de Texas cubre la terapia ABA? | Auvia', description: 'Sí, Medicaid de Texas cubre la terapia ABA para niños y jóvenes menores de 21 años que califican. Qué necesita y cómo empezar en Irving.', twin: '/blog/texas-medicaid-aba-therapy', crumbs: ['¿Medicaid de Texas cubre la terapia ABA?'], schema: ['article'], article: { headline: '¿Medicaid de Texas cubre la terapia ABA? Guía para padres', datePublished: BLOG_DATES.medicaid, image: '/images/blog/texas-medicaid-aba-therapy.webp' } },
  { path: '/es/blog/despues-del-diagnostico-de-autismo', lang: 'es', title: 'Diagnóstico de autismo: 7 pasos a seguir | Auvia', description: 'Una guía clara para padres después de un diagnóstico de autismo: el reporte, el seguro, las terapias, ECI, la escuela y su propio bienestar.', twin: '/blog/after-autism-diagnosis-next-steps', crumbs: ['Diagnóstico de autismo: 7 pasos a seguir'], schema: ['article'], article: { headline: 'Su hijo acaba de recibir un diagnóstico de autismo: 7 pasos a seguir', datePublished: BLOG_DATES.diagnosis, image: '/images/blog/after-autism-diagnosis-next-steps.webp' } },
  // Spanish versions of the remaining pages (translated for Auvia's review)
  { path: '/es/terapia-en-el-centro', lang: 'es', title: 'Terapia ABA en el centro en Irving, TX | Auvia', description: 'Terapia ABA individual para niños de 18 meses a 10 años en nuestro centro de Las Colinas, con supervisión de un BCBA y juego con otros niños.', twin: '/aba-therapy/in-clinic', crumbs: ['Terapia ABA', 'Terapia en el centro'], parents: ['/es/terapia-aba'], faqs: F.inClinicFaqsEs },
  { path: '/es/rutinas-diarias', lang: 'es', title: 'Rutinas diarias para niños con autismo | Auvia', description: 'Ayuda para ir al baño, vestirse, la higiene y la hora de dormir, con un plan paso a paso de un BCBA. Irving, TX.', twin: '/aba-therapy/daily-living-skills', crumbs: ['Terapia ABA', 'Rutinas diarias'], parents: ['/es/terapia-aba'], faqs: F.dailyLivingFaqsEs },
  { path: '/es/sesiones-para-padres', lang: 'es', title: 'Sesiones para padres con un BCBA | Auvia Irving', description: 'Cada plan de Auvia incluye sesiones con un BCBA para padres, con estrategias prácticas para la vida en casa.', twin: '/aba-therapy/parent-coaching', crumbs: ['Terapia ABA', 'Sesiones para padres'], parents: ['/es/terapia-aba'], faqs: F.parentCoachingFaqsEs },
  { path: '/es/primeros-90-dias', lang: 'es', title: 'Los primeros 90 días de terapia ABA | Auvia', description: 'Qué esperar semana a semana en los primeros 90 días de terapia ABA en Auvia, Irving, y cómo participa usted.', twin: '/first-90-days', crumbs: ['Recursos', 'Primeros 90 días'], parents: ['/es/recursos'] },
  { path: '/es/nosotros', lang: 'es', title: 'Sobre Auvia Behavior Centers | Terapia ABA en Irving', description: 'Auvia facilita que las familias de Irving empiecen la terapia ABA, sin importar su seguro ni el idioma que hablan en casa.', twin: '/about', crumbs: ['Nosotros'] },
  { path: '/es/referencias', lang: 'es', title: 'Refiera a una familia a terapia ABA | Auvia Irving', description: 'Para pediatras, evaluadores y escuelas cerca de Irving: refiera a una familia a Auvia. Respondemos cada referencia en 24 horas hábiles.', twin: '/referrals', crumbs: ['Para médicos y referencias'] },
  { path: '/es/contacto', lang: 'es', title: 'Contacto | Auvia Behavior Centers, Irving, TX', description: 'Llame al (945) 758-1087 o visítenos en 3100 Premier Dr, Suite 208, Irving. Abierto de lunes a viernes, de 8 a. m. a 4:30 p. m.', twin: '/contact', crumbs: ['Contacto'] },
  { path: '/es/empleos', lang: 'es', title: 'Empleos de BCBA, RBT y técnico de conducta | Auvia', description: 'Únase al equipo de ABA de Auvia en Las Colinas, Irving. Buscamos BCBA, RBT y técnicos de conducta. Se anima a aplicar a personas bilingües.', twin: '/careers', crumbs: ['Empleos'] },
  { path: '/es/que-es-aba', lang: 'es', title: '¿Qué es la terapia ABA? Guía para padres | Auvia', description: 'Cómo funciona la terapia ABA, quién la ofrece, cómo son las sesiones y cómo se cubre, explicado para padres en Irving, TX.', twin: '/what-is-aba', crumbs: ['Recursos', '¿Qué es la terapia ABA?'], parents: ['/es/recursos'], faqs: F.whatIsAbaFaqsEs, schema: ['medical'] },
  { path: '/es/que-es-autismo', lang: 'es', title: 'Señales de autismo y próximos pasos | Auvia', description: 'Señales comunes de autismo, cuándo hacen pruebas los pediatras, cómo funciona el diagnóstico y dónde encontrar apoyo cerca de Irving.', twin: '/what-is-autism', crumbs: ['Recursos', 'Entender el autismo'], parents: ['/es/recursos'], faqs: F.whatIsAutismFaqsEs, schema: ['medical'] },
  { path: '/es/recursos', lang: 'es', title: 'Recursos sobre autismo y ABA para padres | Auvia', description: 'Guías para familias de Irving: qué es ABA, señales de autismo, cómo obtener un diagnóstico, seguro, primeros pasos y artículos.', twin: '/resources', crumbs: ['Recursos'] },
  { path: '/es/areas-que-atendemos', lang: 'es', title: 'Terapia ABA en Irving, Coppell y Farmers Branch | Auvia', description: 'Terapia ABA en nuestro centro de Las Colinas y en casa a unas 10 millas: Irving, Coppell, Farmers Branch y ciudades cercanas.', twin: '/areas-we-serve', crumbs: ['Áreas que atendemos'] },
  { path: '/es/estandares-clinicos', lang: 'es', title: 'Nuestros estándares clínicos | Auvia Behavior Centers', description: 'Planes dirigidos por un BCBA, el código de ética de la BACB, la privacidad y cómo Auvia revisa la información de este sitio.', twin: '/clinical-standards', crumbs: ['Estándares clínicos'], schema: ['medical'] },
  { path: '/es/privacidad', lang: 'es', title: 'Política de privacidad | Auvia Behavior Centers', description: 'Cómo Auvia Behavior Centers recopila, usa y protege la información que las familias nos comparten.', twin: '/privacy', crumbs: ['Política de privacidad'] },
  { path: '/es/terminos', lang: 'es', title: 'Términos de uso | Auvia Behavior Centers', description: 'Los términos que aplican cuando usa el sitio web de Auvia Behavior Centers.', twin: '/terms', crumbs: ['Términos de uso'] },
  { path: '/es/accesibilidad', lang: 'es', title: 'Accesibilidad | Auvia Behavior Centers', description: 'Auvia Behavior Centers quiere un sitio web que todas las familias puedan usar. Cómo comunicarse si algo no le funciona.', twin: '/accessibility', crumbs: ['Accesibilidad'] },
  // Internal review page for sections that are not approved yet (noindex, not in the sitemap)
  { path: '/unapproved-sections', lang: 'en', title: 'Unapproved sections | Auvia (internal)', description: 'Internal review page: sections not in the approved content, kept for Auvia to approve or remove.', crumbs: ['Unapproved sections'], noindex: true },
  // Kept pages (not part of the handoff copy, still linked from the footer)
  { path: '/privacy', lang: 'en', twin: '/es/privacidad', title: 'Privacy Policy | Auvia Behavior Centers', description: 'How Auvia Behavior Centers collects, uses and protects the information families share with us.', crumbs: ['Privacy policy'] },
  { path: '/terms', lang: 'en', twin: '/es/terminos', title: 'Terms of Use | Auvia Behavior Centers', description: 'The terms that apply when you use the Auvia Behavior Centers website.', crumbs: ['Terms of use'] },
  { path: '/accessibility', lang: 'en', twin: '/es/accesibilidad', title: 'Accessibility | Auvia Behavior Centers', description: 'Auvia Behavior Centers is committed to a website every family can use. How to reach us if something does not work for you.', crumbs: ['Accessibility'] },
];

export const ROUTE_MAP: Record<string, RouteMeta> = Object.fromEntries(ROUTES.map((r) => [r.path, r]));

export function isPublished(meta: RouteMeta, now = new Date()) {
  if (!meta.article) return true;
  return new Date(`${meta.article.datePublished}T06:00:00Z`).getTime() <= now.getTime();
}

const abs = (p: string) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`);
export const canonicalOf = (p: string) => abs(p);

export function hreflangOf(meta: RouteMeta) {
  if (!meta.twin) return [];
  const en = meta.lang === 'en' ? meta.path : meta.twin;
  const es = meta.lang === 'es' ? meta.path : meta.twin;
  return [
    { hreflang: 'en-US', href: abs(en) },
    { hreflang: 'es-US', href: abs(es) },
    { hreflang: 'x-default', href: abs(en) },
  ];
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
function clinic(lang: Lang) {
  const node: Record<string, unknown> = {
    '@type': 'MedicalClinic',
    '@id': `${SITE_URL}/#clinic`,
    name: NAME,
    url: abs(lang === 'es' ? '/es' : '/'),
    logo: abs(LOGO_PATH),
    image: abs(LOGO_PATH),
    telephone: PHONE,
    email: EMAIL,
    inLanguage: lang === 'es' ? 'es' : 'en',
    availableLanguage: ['English', 'Spanish'],
    medicalSpecialty: 'Applied Behavior Analysis therapy for children with autism',
    description: lang === 'es'
      ? 'Centro de terapia ABA en Las Colinas, Irving, para niños con autismo de 18 meses a 16 años.'
      : 'ABA therapy center in Las Colinas, Irving for children with autism from 18 months to 16 years.',
    address: { '@type': 'PostalAddress', streetAddress: STREET, addressLocality: CITY, addressRegion: REGION, postalCode: ZIP, addressCountry: 'US' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: '08:00', closes: '16:30' }],
    areaServed: ['Irving', 'Las Colinas', 'Valley Ranch', 'Coppell', 'Farmers Branch', 'Grapevine', 'Euless', 'Dallas'].map((name) => ({ '@type': 'City', name })),
    paymentAccepted: 'Texas Medicaid, BCBS Medicaid, BCBS, Aetna, Curative',
    isAccessibleForFree: false,
  };
  if (GEO) node.geo = { '@type': 'GeoCoordinates', latitude: GEO.latitude, longitude: GEO.longitude };
  return node;
}

const org = { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: NAME, url: `${SITE_URL}/`, logo: abs(LOGO_PATH) };

export function schemaOf(meta: RouteMeta): object[] {
  const out: object[] = [];
  const homeName = meta.lang === 'es' ? 'Inicio' : 'Home';
  const homePath = meta.lang === 'es' ? '/es' : '/';
  if (meta.path !== '/' && meta.path !== '/es') {
    const items = [{ name: homeName, path: homePath }];
    meta.crumbs.forEach((name, i) => items.push({ name, path: i === meta.crumbs.length - 1 ? meta.path : (meta.parents?.[i] ?? meta.path) }));
    out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })) });
  }
  for (const kind of meta.schema ?? []) {
    if (kind === 'clinic') out.push({ '@context': 'https://schema.org', ...clinic(meta.lang) });
    if (kind === 'inHomeService') out.push({
      '@context': 'https://schema.org', '@type': 'Service', serviceType: meta.lang === 'es' ? 'Terapia ABA en casa' : 'In-home ABA therapy',
      name: meta.lang === 'es' ? 'Terapia ABA en casa' : 'In-home ABA therapy', inLanguage: meta.lang,
      description: meta.description, provider: { '@id': `${SITE_URL}/#clinic`, '@type': 'MedicalClinic', name: NAME, telephone: PHONE, address: ADDRESS },
      audience: { '@type': 'PeopleAudience', suggestedMinAge: 1.5, suggestedMaxAge: 16 },
      areaServed: { '@type': 'GeoCircle', geoMidpoint: { '@type': 'PostalAddress', postalCode: ZIP, addressLocality: CITY, addressRegion: REGION }, geoRadius: '16093' },
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: [...DAYS, 'Saturday', 'Sunday'], opens: '08:00', closes: '20:00' },
    });
    if (kind === 'medical') out.push({
      '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: meta.title, description: meta.description, url: abs(meta.path),
      inLanguage: meta.lang, lastReviewed: REVIEWED_DATE_ISO, reviewedBy: org, publisher: { '@type': 'MedicalClinic', '@id': `${SITE_URL}/#clinic`, name: NAME, url: `${SITE_URL}/` },
      audience: { '@type': 'MedicalAudience', audienceType: 'Patient' },
    });
    if (kind === 'article' && meta.article) out.push({
      '@context': 'https://schema.org', '@type': 'Article', headline: meta.article.headline, description: meta.description, inLanguage: meta.lang,
      datePublished: meta.article.datePublished, dateModified: meta.article.datePublished, image: abs(meta.article.image),
      author: org, publisher: org, mainEntityOfPage: abs(meta.path), reviewedBy: org,
    });
    if (kind === 'jobs') {
      for (const role of JOB_ROLES) out.push({
        '@context': 'https://schema.org', '@type': 'JobPosting', title: role.title, description: `<p>${role.description}</p>`,
        datePosted: JOBS_DATE_POSTED, employmentType: ['FULL_TIME', 'PART_TIME'],
        hiringOrganization: { '@type': 'Organization', name: NAME, sameAs: `${SITE_URL}/`, logo: abs(LOGO_PATH) },
        jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: STREET, addressLocality: CITY, addressRegion: REGION, postalCode: ZIP, addressCountry: 'US' } },
        directApply: true,
      });
    }
  }
  if (meta.faqs?.length) out.push({
    '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: meta.lang,
    mainEntity: meta.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  });
  return out;
}

// Set datePosted to the real posting date from the hiring system before launch (build rule 9).
export const JOBS_DATE_POSTED = '2026-12-20';
export const JOB_ROLES = [
  { id: 'bcba', title: 'Board Certified Behavior Analyst (BCBA)', description: 'Assess children, write and supervise ABA treatment plans and coach parents at Auvia Behavior Centers in Las Colinas, Irving, TX. Full or part time. Bilingual (English and Spanish) applicants encouraged to apply.' },
  { id: 'rbt', title: 'Registered Behavior Technician (RBT)', description: 'Work one-on-one with children under BCBA supervision at Auvia Behavior Centers in Las Colinas, Irving, TX, in the center and in family homes. Full or part time. Bilingual (English and Spanish) applicants encouraged to apply.' },
  { id: 'bt', title: 'Behavior Technician (BT)', description: 'Work one-on-one with children under BCBA supervision while building experience, with BCBA supervision and training, at Auvia Behavior Centers in Las Colinas, Irving, TX. Full or part time. Bilingual (English and Spanish) applicants encouraged to apply.' },
];

