import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Define all key public routes and their specific SEO metadata
const routes = [
  {
    path: '',
    title: 'ABA Therapy in Irving, TX | Auvia Behavior Centers',
    description: 'ABA therapy for children with autism in Las Colinas, Irving. Medicaid welcome, BCBA parent coaching, in-clinic and in-home care. Call (945) 758-1087.',
    keywords: 'Auvia, Auvia Behavior Centers, Auvia Therapy, autism therapy, autism treatment, ABA therapy, play-based ABA, early intervention autism',
    canonical: 'https://auviatherapy.com',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'services',
    title: 'ABA Therapy for Children in Irving | Auvia',
    description: 'Play-based ABA therapy planned by BCBAs: in-clinic, in-home, daily living skills and parent coaching in Irving, TX.',
    keywords: 'autism therapy services, center based ABA, early intervention, school readiness, parent coaching, autism treatment',
    canonical: 'https://auviatherapy.com/services',
    image: 'https://auviatherapy.com/images/kids-aba.jpg'
  },
  {
    path: 'parent-help-center',
    title: 'Autism & ABA Resources for Parents | Auvia Irving',
    description: 'Guides for Irving families: what ABA is, signs of autism, getting a diagnosis, insurance and first steps.',
    keywords: 'autism parent support, autism therapy guides, autism diagnosis steps, family support autism, parent behavior training',
    canonical: 'https://auviatherapy.com/parent-help-center',
    image: 'https://auviatherapy.com/images/kids-Therapy.jpg'
  },
  {
    path: 'what-is-autism',
    title: 'Signs of Autism in Toddlers & Next Steps | Auvia',
    description: 'Common signs of autism, when pediatricians screen, how diagnosis works and where to find support near Irving, TX.',
    keywords: 'understanding autism, ASD traits, autism milestones, autism spectrum disorder, pediatric development, autism therapy help',
    canonical: 'https://auviatherapy.com/what-is-autism',
    image: 'https://auviatherapy.com/images/kids-diagnosis.jpg'
  },
  {
    path: 'what-is-aba',
    title: 'What Is ABA Therapy? A Parent’s Guide | Auvia',
    description: 'How ABA therapy works, who provides it, what sessions look like and how it is covered, explained for parents in Irving, TX.',
    keywords: 'autism therapy ABA, what is ABA therapy, applied behavior analysis, gold standard autism therapy, behavior modification',
    canonical: 'https://auviatherapy.com/what-is-aba',
    image: 'https://auviatherapy.com/images/kids-aba.jpg'
  },
  {
    path: 'insurance-by-state',
    title: 'Autism Therapy Insurance Coverage by State',
    description: 'See which insurance plans Auvia accepts for ABA therapy in Texas: Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative.',
    keywords: 'autism therapy insurance, ABA therapy insurance, in network autism care, Texas ABA insurance, Aetna autism therapy',
    canonical: 'https://auviatherapy.com/insurance-by-state',
    image: 'https://auviatherapy.com/images/kids-insurance.jpg'
  },
  {
    path: 'insurance-financial-assistance',
    title: 'Autism Therapy Insurance & Billing Assistance',
    description: 'How insurance and Medicaid work for ABA therapy at Auvia. We accept Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative, and check your benefits for free.',
    keywords: 'autism therapy financial aid, ABA insurance assistance, funding autism therapy, insurance copays ABA',
    canonical: 'https://auviatherapy.com/insurance-financial-assistance',
    image: 'https://auviatherapy.com/images/kids-insurance.jpg'
  },
  {
    path: 'locations',
    title: 'Find an Autism Therapy Center Near You | Locations',
    description: 'Visit Auvia’s ABA center at 3100 Premier Dr, Suite 208, in Las Colinas, Irving. In-clinic and in-home ABA for ages 18 months to 16 years.',
    keywords: 'autism therapy locations, autism center near me, local ABA therapy, finding an autism clinic, local BCBA services',
    canonical: 'https://auviatherapy.com/locations',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'about',
    title: 'About Auvia Behavior Centers | ABA Therapy in Irving',
    description: 'Auvia makes it simple for Irving families to start ABA therapy, whatever their insurance or the language they speak at home.',
    keywords: 'Auvia mission, autism therapy experts, BCBA leaders, clinical excellence autism care',
    canonical: 'https://auviatherapy.com/about',
    image: 'https://auviatherapy.com/images/about-kids.jpg'
  },
  {
    path: 'careers',
    title: 'BCBA, RBT & Behavior Technician Jobs in Irving | Auvia',
    description: 'Join Auvia’s ABA team in Las Colinas, Irving. Now hiring BCBAs, RBTs and behavior technicians. Bilingual applicants encouraged.',
    keywords: 'autism therapy careers, BCBA jobs, RBT jobs, careers in ABA, Auvia careers, behavior technician jobs',
    canonical: 'https://auviatherapy.com/careers',
    image: 'https://auviatherapy.com/images/kids-team.jpg'
  },
  {
    path: 'contact',
    title: 'Contact Auvia Behavior Centers | Irving, TX',
    description: 'Call (945) 758-1087 or visit 3100 Premier Dr, Suite 208, Irving. Open Monday to Friday, 8 AM to 4:30 PM. Se habla español.',
    keywords: 'contact autism center, autism therapy intake, schedule center tour, verify ABA insurance',
    canonical: 'https://auviatherapy.com/contact',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'privacy',
    title: 'Privacy Policy | Patient Data & HIPAA Safety Standards',
    description: 'Read the Privacy Policy of Auvia Behavior Centers. Learn how we safeguard your child\'s data and comply with HIPAA security guidelines.',
    keywords: 'patient privacy, HIPAA compliance autism, medical data safety, Auvia privacy policy',
    canonical: 'https://auviatherapy.com/privacy',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'locations/irving-tx',
    title: 'Autism Therapy Center in Las Colinas, Irving | Auvia',
    description: 'Visit Auvia’s ABA center at 3100 Premier Dr, Suite 208, Irving. Programs for ages 18 months to 16 years. Book a tour.',
    keywords: 'autism therapy Irving, ABA therapy Irving TX, autism center Irving, pediatric therapist Irving, early intervention autism',
    canonical: 'https://auviatherapy.com/locations/irving-tx',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'terms',
    title: 'Terms of Service | Auvia Behavior Centers',
    description: 'Read the Terms of Service for Auvia Behavior Centers. Understand your rights, our policies on services, appointments, insurance billing, and HIPAA compliance.',
    keywords: 'auvia terms of service, aba therapy terms, auvia behavior centers policies, autism therapy terms',
    canonical: 'https://auviatherapy.com/terms',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'accessibility',
    title: 'Accessibility Statement | Auvia Behavior Centers',
    description: 'Auvia Behavior Centers is committed to ensuring digital accessibility for people with disabilities. Learn about our WCAG 2.1 AA compliance and accessibility features.',
    keywords: 'auvia accessibility, wcag compliance, aba therapy accessibility, accessible website autism',
    canonical: 'https://auviatherapy.com/accessibility',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'parent-guide',
    title: 'Your Child’s First 90 Days of ABA Therapy | Auvia',
    description: 'What to expect week by week in your child’s first 90 days of ABA therapy at Auvia in Irving, and how you take part.',
    keywords: 'aba therapy guide, new family aba, first day aba therapy, auvia family guide, autism therapy what to expect',
    canonical: 'https://auviatherapy.com/parent-guide',
    image: 'https://auviatherapy.com/images/kids-hero.jpg'
  },
  {
    path: 'insurance',
    title: 'ABA Therapy Insurance & Medicaid in Texas | Auvia',
    description: 'We accept Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative, and check your benefits for free.',
    keywords: 'insurance verification, autism therapy insurance, aba clinic pricing, child autism coverage, in network aba therapy',
    canonical: 'https://auviatherapy.com/insurance',
    image: 'https://auviatherapy.com/images/kids-insurance.jpg'
  }
];

const distPath = path.join(__dirname, 'dist');
const indexPath = path.join(distPath, 'index.html');

console.log('🚀 Running Auvia Static Pre-Rendering (SSG) Script...');

if (!fs.existsSync(indexPath)) {
  console.error('❌ Error: dist/index.html not found! Run "npm run build" first.');
  process.exit(1);
}

// Helper to generate semantic static HTML body for crawlers (SSG indexation)
function getSemanticBody(route) {
  const currentYear = new Date().getFullYear();
  const commonHeader = `
    <header style="padding: 20px; background: #ffffff; border-bottom: 1px solid #eaeaea;">
      <nav style="display: flex; gap: 20px; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto; flex-wrap: wrap;">
        <a href="/" style="font-weight: bold; text-decoration: none; color: #141414; font-size: 1.35rem;">Auvia Behavior Centers</a>
        <div style="display: flex; gap: 20px; flex-wrap: wrap;">
          <a href="/services" style="text-decoration: none; color: #4d9689; font-weight: 600;">Services</a>
          <a href="/locations" style="text-decoration: none; color: #4d9689; font-weight: 600;">Locations</a>
          <a href="/parent-help-center" style="text-decoration: none; color: #4d9689; font-weight: 600;">Parent Resources</a>
          <a href="/careers" style="text-decoration: none; color: #4d9689; font-weight: 600;">Careers</a>
          <a href="/contact" style="text-decoration: none; color: #141414; font-weight: bold;">Get Started</a>
        </div>
      </nav>
    </header>
  `;

  const commonFooter = `
    <footer style="background: #141414; color: #ffffff; padding: 60px 20px; text-align: center; margin-top: auto; border-top: 5px solid #4d9689;">
      <div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 25px;">
        <h3 style="font-size: 1.6rem; margin: 0; color: #4d9689;">Auvia Behavior Centers</h3>
        <p style="color: #a0aec0; max-width: 600px; margin: 0 auto; line-height: 1.6;">ABA therapy for children with autism in Las Colinas, Irving. 3100 Premier Dr, Suite 208, Irving, TX 75063 · (945) 758-1087 · Monday to Friday, 8 AM to 4:30 PM.</p>
        <div style="display: flex; gap: 20px; justify-content: center; margin: 15px 0; flex-wrap: wrap;">
          <a href="/services" style="color: #e2e8f0; text-decoration: none;">Services</a> |
          <a href="/locations" style="color: #e2e8f0; text-decoration: none;">Locations</a> |
          <a href="/parent-help-center" style="color: #e2e8f0; text-decoration: none;">Parent Help Center</a> |
          <a href="/careers" style="color: #e2e8f0; text-decoration: none;">Careers</a> |
          <a href="/privacy" style="color: #e2e8f0; text-decoration: none;">Privacy Policy</a>
        </div>
        <p style="color: #718096; font-size: 0.85rem; margin: 0;">&copy; ${currentYear} Auvia Behavior Centers. All rights reserved.</p>
      </div>
    </footer>
  `;

  return `
    <div style="display: flex; flex-direction: column; min-height: 100vh; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #faf9f6; color: #2d3748;">
      ${commonHeader}
      <main style="flex: 1; max-width: 900px; margin: 60px auto; padding: 0 20px; width: 100%; box-sizing: border-box;">
        <article style="background: #ffffff; padding: 40px; border-radius: 32px; border: 1px solid #141414; box-shadow: 4px 4px 0px #141414;">
          <h1 style="font-size: 2.8rem; color: #141414; margin-top: 0; margin-bottom: 24px; font-family: Georgia, serif;">${route.title}</h1>
          <p style="font-size: 1.25rem; line-height: 1.7; color: #4a5568; margin-bottom: 40px; font-weight: 500;">${route.description}</p>
          
          <section style="margin-top: 40px; padding: 35px; background: #faf9f6; border: 1px solid #e2e8f0; border-radius: 24px;">
            <h2 style="font-size: 1.8rem; color: #141414; margin-top: 0; margin-bottom: 20px;">Compassionate, Evidence-Based Autism Care</h2>
            <p style="line-height: 1.8; color: #4a5568; font-size: 1.1rem; margin: 0;">
              Auvia Behavior Centers provides individualized, play-based Applied Behavior Analysis (ABA) therapy designed to support communication, social connection, and everyday life skills. Our clinical team of BCBAs and RBTs partners closely with each family to nurture growth in sensory-friendly learning environments.
            </p>
          </section>
          
          <div style="margin-top: 45px; text-align: center;">
            <a href="/contact" style="display: inline-block; padding: 18px 45px; background: #141414; color: #ffffff; text-decoration: none; font-weight: bold; border-radius: 20px; font-size: 1.2rem; border: 2px solid #141414; transition: all 0.3s;">Verify Insurance & Get Started Today</a>
          </div>
        </article>
      </main>
      ${commonFooter}
    </div>
  `;
}

// 2. Read the default compiled template
const indexHtml = fs.readFileSync(indexPath, 'utf-8');

// 3. Process each route
routes.forEach((route) => {
  let content = indexHtml;
  const siteName = 'Auvia Behavior Centers';
  const fullTitle = route.title.includes('Auvia') ? route.title : `${route.title} | ${siteName}`;

  // Replace primary title
  content = content.replace(
    /<title>.*?<\/title>/gi,
    `<title>${fullTitle}</title>`
  );

  // Replace primary description
  content = content.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/gi,
    `<meta name="description" content="${route.description}" />`
  );

  // Replace primary keywords
  content = content.replace(
    /<meta\s+name="keywords"\s+content=".*?"\s*\/?>/gi,
    `<meta name="keywords" content="${route.keywords}" />`
  );

  // Replace canonical URL
  content = content.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/gi,
    `<link rel="canonical" href="${route.canonical}" />`
  );

  // Replace Open Graph og:title
  content = content.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/gi,
    `<meta property="og:title" content="${fullTitle}" />`
  );

  // Replace Open Graph og:description
  content = content.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/gi,
    `<meta property="og:description" content="${route.description}" />`
  );

  // Replace Open Graph og:url
  content = content.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/gi,
    `<meta property="og:url" content="${route.canonical}" />`
  );

  // Replace Open Graph og:image
  content = content.replace(
    /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/gi,
    `<meta property="og:image" content="${route.image}" />`
  );

  // Replace Twitter twitter:title
  content = content.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/gi,
    `<meta name="twitter:title" content="${fullTitle}" />`
  );

  // Replace Twitter twitter:description
  content = content.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/gi,
    `<meta name="twitter:description" content="${route.description}" />`
  );

  // Replace Twitter twitter:image
  content = content.replace(
    /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/gi,
    `<meta name="twitter:image" content="${route.image}" />`
  );

  // Inject semantic HTML body into root for crawler indexability (SSG)
  const semanticBody = getSemanticBody(route);
  content = content.replace(
    /<div\s+id="root"><\/div>/gi,
    `<div id="root">${semanticBody}</div>`
  );

  if (route.path === '') {
    // For root (Home page), write directly back to dist/index.html
    fs.writeFileSync(indexPath, content, 'utf-8');
    console.log(`  ✓ Pre-rendered Home page: dist/index.html`);
  } else {
    // Create subfolder e.g., dist/services/
    const routeDir = path.join(distPath, route.path);
    fs.mkdirSync(routeDir, { recursive: true });
    
    // Write static pre-rendered index.html inside the subfolder
    const routeIndexPath = path.join(routeDir, 'index.html');
    fs.writeFileSync(routeIndexPath, content, 'utf-8');
    console.log(`  ✓ Pre-rendered route: /${route.path} -> dist/${route.path}/index.html`);
  }
});

console.log('🎉 Static pre-rendering completed successfully! All routes fully indexed.');
