import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { LocationMap } from './LocationMap';
import { LanguageSwitch } from '../site/lang';

// Footer text in both languages; Spanish pages (/es/...) show the Spanish column labels and links.
const T = {
  en: {
    home: '/',
    programs: 'Our Programs',
    programLinks: [
      ['/aba-therapy/in-clinic', 'In-clinic ABA'], ['/aba-therapy/in-home', 'In-home ABA'], ['/aba-therapy/daily-living-skills', 'Daily living skills'],
      ['/aba-therapy/parent-coaching', 'Parent coaching'], ['/insurance', 'Insurance and Medicaid'], ['/get-started', 'Get started'],
    ],
    quick: 'Quick Links',
    quickLinks: [
      ['/resources', 'Parent resources'], ['/clinical-standards', 'Clinical standards'], ['/areas-we-serve', 'Areas we serve'], ['/careers', 'Careers'],
      ['/about', 'About'], ['/referrals', 'For doctors and referral partners'], ['/faq', 'Parent FAQ'], ['/contact', 'Contact'],
    ],
    touch: 'Get in Touch',
    language: 'Language',
    rights: 'Built with Love.',
    trademark: 'BCBA® and RBT® are registered trademarks of the Behavior Analyst Certification Board, Inc.®',
    legal: [['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/accessibility', 'Accessibility']],
  },
  es: {
    home: '/es',
    programs: 'Nuestros programas',
    programLinks: [
      ['/es/terapia-en-el-centro', 'Terapia ABA en el centro'], ['/es/terapia-en-casa', 'Terapia ABA en casa'], ['/es/rutinas-diarias', 'Rutinas diarias'],
      ['/es/sesiones-para-padres', 'Sesiones para padres'], ['/es/seguro-medicaid', 'Seguro y Medicaid'], ['/es/como-empezar', 'Cómo empezar'],
    ],
    quick: 'Enlaces rápidos',
    quickLinks: [
      ['/es/recursos', 'Recursos para padres'], ['/es/estandares-clinicos', 'Estándares clínicos'], ['/es/areas-que-atendemos', 'Áreas que atendemos'], ['/es/empleos', 'Empleos'],
      ['/es/nosotros', 'Nosotros'], ['/es/referencias', 'Para médicos y referencias'], ['/es/preguntas-frecuentes', 'Preguntas frecuentes'], ['/es/contacto', 'Contacto'],
    ],
    touch: 'Contáctenos',
    language: 'Idioma',
    rights: 'Hecho con cariño.',
    trademark: 'BCBA® y RBT® son marcas registradas de Behavior Analyst Certification Board, Inc.®',
    legal: [['/es/privacidad', 'Privacidad'], ['/es/terminos', 'Términos'], ['/es/accesibilidad', 'Accesibilidad']],
  },
} as const;

export const Footer = () => {
  const { pathname } = useLocation();
  const t = pathname === '/es' || pathname.startsWith('/es/') ? T.es : T.en;
  return (
    <footer className="bg-white border-t border-brand-teal/5 pt-32 pb-16 relative overflow-hidden">
      <div className="blob-bg w-[300px] h-[300px] bg-brand-peach/20 bottom-[-5%] left-[-5%]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-16">
          <div className="space-y-8">
            <Link to={t.home} className="flex items-center gap-3 group">
              <img src="/brand/auvia-logo.webp" alt="Auvia" width={560} height={254} loading="lazy" className="h-12 w-auto" />
            </Link>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-2xl bg-brand-mint/30 text-brand-teal flex items-center justify-center hover:bg-brand-teal hover:text-white transition-all duration-300 cursor-pointer shadow-sm">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-2xl bg-brand-mint/30 text-brand-teal flex items-center justify-center hover:bg-brand-teal hover:text-white transition-all duration-300 cursor-pointer shadow-sm">
                <Instagram size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-2xl bg-brand-mint/30 text-brand-teal flex items-center justify-center hover:bg-brand-teal hover:text-white transition-all duration-300 cursor-pointer shadow-sm">
                <Linkedin size={18} />
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-ink font-kids">{t.language}</span>
              <LanguageSwitch />
            </div>
          </div>

          <div>
            <h3 className="text-brand-ink font-bold text-xs uppercase tracking-widest mb-8 font-kids">{t.programs}</h3>
            <ul className="space-y-4 text-sm font-bold text-brand-sage font-kids">
              {t.programLinks.map(([to, label]) => <li key={to}><Link to={to} className="hover:text-brand-teal transition-colors">{label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h3 className="text-brand-ink font-bold text-xs uppercase tracking-widest mb-8 font-kids">{t.quick}</h3>
            <ul className="space-y-4 text-sm font-bold text-brand-sage font-kids">
              {t.quickLinks.map(([to, label]) => <li key={to}><Link to={to} className="hover:text-brand-teal transition-colors">{label}</Link></li>)}
            </ul>
          </div>

          <div className="space-y-8">
            <h3 className="text-brand-ink font-bold text-xs uppercase tracking-widest mb-8 font-kids">{t.touch}</h3>
            <ul className="space-y-5 text-sm text-brand-sage font-medium">
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-brand-teal" />
                <a href="tel:+19457581087" className="hover:text-brand-teal transition-colors">(945) 758-1087</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-brand-teal" />
                <a href="mailto:admin@auviatherapy.com" className="hover:text-brand-teal transition-colors">admin@auviatherapy.com</a>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-brand-teal mt-1" />
                3100 Premier Dr, Suite 208 <br />
                Irving, TX 75063
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-map">
          <LocationMap />
        </div>

        <div className="pt-12 border-t border-brand-teal/10 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold text-brand-sage font-kids">
          <div className="flex flex-col gap-2">
            <p>© {new Date().getFullYear()} Auvia Behavior Centers. {t.rights}</p>
            <p className="font-sans font-medium text-xs text-brand-sage/70">{t.trademark}</p>
          </div>
          <div className="flex gap-8">
            {t.legal.map(([to, label]) => <Link key={to} to={to} className="hover:text-brand-teal transition-colors">{label}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  );
};
