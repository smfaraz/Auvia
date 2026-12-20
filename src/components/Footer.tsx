import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Smile, Facebook, Instagram, Linkedin } from 'lucide-react';
import { LocationMap } from './LocationMap';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-brand-teal/5 pt-32 pb-16 relative overflow-hidden">
      <div className="blob-bg w-[300px] h-[300px] bg-brand-peach/20 bottom-[-5%] left-[-5%]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-16">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-brand-teal rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform duration-300">
                <Smile size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-kids font-bold text-brand-ink tracking-tight leading-none">Auvia</span>
                <span className="text-[10px] font-bold text-brand-teal uppercase tracking-widest mt-1">Behavior Centers</span>
              </div>
            </Link>
            <p className="text-brand-sage text-sm leading-relaxed max-w-xs font-medium">
              A warm, playful sanctuary where clinical excellence meets the joy of childhood.
            </p>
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
          </div>

          <div>
            <h3 className="text-brand-ink font-bold text-xs uppercase tracking-widest mb-8 font-kids">Our Programs</h3>
            <ul className="space-y-4 text-sm font-bold text-brand-sage font-kids">
              <li><Link to="/services" className="hover:text-brand-teal transition-colors">In-clinic ABA</Link></li>
              <li><Link to="/services" className="hover:text-brand-teal transition-colors">In-home ABA</Link></li>
              <li><Link to="/services" className="hover:text-brand-teal transition-colors">Daily living skills</Link></li>
              <li><Link to="/services" className="hover:text-brand-teal transition-colors">Parent coaching</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-ink font-bold text-xs uppercase tracking-widest mb-8 font-kids">Quick Links</h3>
            <ul className="space-y-4 text-sm font-bold text-brand-sage font-kids">
              <li><Link to="/about" className="hover:text-brand-teal transition-colors">Our Story</Link></li>
              <li><Link to="/locations" className="hover:text-brand-teal transition-colors">Locations</Link></li>
              <li><Link to="/careers" className="hover:text-brand-teal transition-colors">Join Our Family</Link></li>
              <li><Link to="/contact" className="hover:text-brand-teal transition-colors">Contact Us</Link></li>
              <li><Link to="/parent-help-center" className="hover:text-brand-teal transition-colors underline decoration-brand-peach">Parent Help Center</Link></li>
              <li><Link to="/what-is-autism" className="hover:text-brand-teal transition-colors">What is Autism</Link></li>
              <li><Link to="/what-is-aba" className="hover:text-brand-teal transition-colors">What is ABA</Link></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h3 className="text-brand-ink font-bold text-xs uppercase tracking-widest mb-8 font-kids">Get in Touch</h3>
            <ul className="space-y-5 text-sm text-brand-sage font-medium">
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-brand-teal" />
                <a href="tel:9457581087" className="hover:text-brand-teal transition-colors">(945) 758-1087</a>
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
            <p>© {new Date().getFullYear()} Auvia Behavior Centers. Built with Love.</p>
            <p className="font-sans font-medium text-[10px] text-brand-sage/70">BCBA® and RBT® are registered trademarks of the Behavior Analyst Certification Board, Inc.®</p>
          </div>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-brand-teal transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-brand-teal transition-colors">Terms</Link>
            <Link to="/accessibility" className="hover:text-brand-teal transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
