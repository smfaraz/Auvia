import React, { useState, useEffect, useMemo } from 'react';
import { AuvieSpot } from '../components/auvie/Auvie';
import { Live, Unapproved } from '../site/review';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  MapPin, Phone, ArrowRight, ShieldCheck,
  Sparkles, Mail, Clock, Calendar, Check, HelpCircle, ChevronDown, Blocks, GraduationCap, Users, Navigation, Heart, Star
} from 'lucide-react';
import { GoogleCenterMap } from '../components/GoogleCenterMap';
import { Seo } from '../site/ui';
import { knownCenters } from '../data/known-centers';
import { centerAddress, centerSlug, normalizeCenter, type CenterRecord } from '../data/centers';
import { REVIEW_MODE } from '../lib/review';
import '../styles/locations.css';
import { useText } from '../site/i18n/text';


export const LocationDetail = () => {
  const { tr, go, lang } = useText();
  const { locationSlug: slugParam } = useParams<{ locationSlug: string }>();
  const locationSlug = slugParam ?? 'irving-tx';
  const navigate = useNavigate();
  const initialCenter = knownCenters.find((item) => centerSlug(item) === locationSlug) ?? null;
  const [center, setCenter] = useState<CenterRecord | null>(initialCenter);
  const [loading, setLoading] = useState(!initialCenter);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const fallback = knownCenters.find((item) => centerSlug(item) === locationSlug);
    setCenter(fallback || null);
    setLoading(!fallback && !REVIEW_MODE);
    if (REVIEW_MODE) return () => { active = false; };
    const timeout = window.setTimeout(() => { if (active) setLoading(false); }, 5000);
    const fetchLocation = async () => {
      try {
        const [{ db }, { collection, getDocs }] = await Promise.all([import('../lib/firebase'), import('firebase/firestore')]);
        const querySnapshot = await getDocs(collection(db, 'locations'));
        const centers = querySnapshot.docs.map(doc => normalizeCenter(doc.id, doc.data()));

        // Find the center matching the slug (e.g. "irving-tx")
        const matched = centers.find(c => {
          if (!c.city || !c.state) return false;
          const slug = centerSlug(c);
          return slug === locationSlug;
        });

        if (matched && active) {
          setCenter(matched);
        }
      } catch (err) {
        console.error('Error fetching location:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchLocation();
    return () => { active = false; clearTimeout(timeout); };
  }, [locationSlug]);

  const localSchema = useMemo(() => {
    if (!center) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      "name": `Auvia Behavior Centers - ${center.city}`,
      "alternateName": `Auvia Autism Therapy ${center.city}`,
      "description": `Auvia Behavior Centers in ${center.city}, ${center.state} provides high-quality, play-based Applied Behavior Analysis (ABA) and autism therapy for children.`,
      "telephone": center.phone,
      "url": "https://www.auviatherapy.com/irving-aba-center",
      "logo": "https://auviatherapy.com/favicon.svg",
      "image": center.image || "https://auviatherapy.com/images/about-kids.jpg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": center.address,
        "addressLocality": center.city,
        "addressRegion": center.state,
        "postalCode": center.zip,
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": center.lat,
        "longitude": center.lng
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "08:00",
          "closes": "16:30"
        }
      ],
      "medicalSpecialty": "PediatricBehavioralTherapy",
      "knowsAbout": ["Applied Behavior Analysis", "Autism Therapy", "Early Intervention Programs"]
    };
  }, [center, locationSlug]);

  const faqs = useMemo(() => {
    if (!center) return [];
    return [
      {
        question: `How do I book a tour of the ${center.city} center?`,
        answer: `Visit the center, meet a BCBA and ask every question you have. Tours run Monday to Friday between 8 AM and 4:30 PM. Call (945) 758-1087 or use the form to pick a time.`
      },
      {
        question: `What ages do you serve?`,
        answer: `In-clinic ABA is for children 18 months to 10 years. In-home ABA serves children up to 16.`
      },
      {
        question: `Is the ${center.city} autism clinic in-network with my insurance?`,
        answer: `Our ${center.city} center is in-network with Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process. We handle all authorization filings directly so you can focus on your child's care.`
      },
      {
        question: `How many hours a week will my child attend?`,
        answer: `Your BCBA recommends hours after the assessment, based on your child’s goals, and your insurance approves them.`
      },
      {
        question: `Do you provide in-home ABA?`,
        answer: `Yes. We provide in-home ABA within about 10 miles of the center, with sessions from 8 AM to 8 PM, every day of the week.`
      }
    ];
  }, [center]);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-cream flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-teal border-t-transparent rounded-full animate-spin" />
          <p className="text-brand-sage font-bold text-sm">{tr("Loading clinic details...")}</p>
        </div>
      </div>
    );
  }

  if (!center) {
    return (
      <div className="auvia-location-soon auvia-location-missing min-h-screen bg-brand-cream flex flex-col items-center justify-center font-sans px-6 text-center">
        <h2 className="text-3xl font-kids font-bold text-brand-ink mb-4">{tr("Location Not Found")}</h2>
        <p className="text-brand-sage max-w-md mb-8">
          {tr("The requested clinic landing page does not exist or may have moved.")}
        </p>
        <Link to={go("/irving-aba-center")} className="btn-friendly-primary">
          {tr("View All Active Centers")}
        </Link>
      </div>
    );
  }

  return (
    <div className="public-page auvia-location-detail bg-brand-cream min-h-screen font-sans flex flex-col overflow-x-hidden">
      <Live>
      <Seo path={go("/irving-aba-center")} />
      </Live>

      {/* BREADCRUMB */}


      <Live first>
      {/* HERO SECTION */}
      <section className="pb-16 px-6 lg:px-12 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="route-title-block">
            <div className="loc-eyebrow inline-flex items-center gap-2 px-3 py-1 bg-brand-mint/30 text-brand-teal rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} /> {tr("Las Colinas, Irving")}
            </div>
            <h1 className="text-4xl md:text-5xl font-kids font-bold text-brand-ink mb-6 leading-tight">
              {tr("Auvia Behavior Centers, Irving –")} <span className="text-brand-teal italic">{tr("ABA therapy in Las Colinas")}</span>
            </h1>
      <nav aria-label={tr("Breadcrumb")} className="pt-0 pb-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-brand-sage uppercase tracking-wider">
          <Link to={go("/")} className="hover:text-brand-teal transition-colors">{tr("Home")}</Link>
          <span>/</span>
          <Link to={go("/irving-aba-center")} className="hover:text-brand-teal transition-colors">{tr("Locations")}</Link>
          <span>/</span>
          <span aria-current="page" className="text-brand-teal">{tr(center.city)}</span>
        </div>
      </nav>
            <p className="text-brand-sage text-lg leading-relaxed mb-8 font-medium">
              {tr("Our Irving center is at 3100 Premier Dr, Suite 208, in Las Colinas. We serve families from Irving, Coppell, Farmers Branch, Grapevine, Euless and northwest Dallas with in-clinic ABA and parent coaching. We also provide")} <Link to={go("/aba-therapy/in-home")} className="text-brand-teal underline underline-offset-4">{tr("in-home ABA")}</Link> {tr("within about 10 miles of the center, with sessions from 8 AM to 8 PM, every day of the week. See all")}{lang === 'en' && <> <Link to="/areas-we-serve" className="text-brand-teal underline underline-offset-4">areas we serve</Link>.</>}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="loc-fact-icon w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-teal shrink-0 border border-gray-100">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-ink text-sm uppercase tracking-wider">{tr("Address")}</h4>
                  <p className="text-gray-600 text-sm mt-0.5">{tr(center.address)}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="loc-fact-icon w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-teal shrink-0 border border-gray-100">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-ink text-sm uppercase tracking-wider">{tr("Phone")}</h4>
                  {center.phone ? <a href={`tel:${center.phone.replace(/[^0-9]/g, '')}`} className="text-brand-teal text-sm mt-0.5 font-bold hover:underline">
                    {tr(center.phone)}
                  </a> : <Link to={go("/contact")} className="text-brand-teal text-sm">{tr("Ask for contact details")}</Link>}
                </div>
              </div>
              {lang === 'es' && <div className="flex items-start gap-4">
                <div className="loc-fact-icon w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-teal shrink-0 border border-gray-100">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-ink text-sm uppercase tracking-wider">Correo</h4>
                  <a href="mailto:admin@auviatherapy.com" className="text-brand-teal text-sm mt-0.5 font-bold hover:underline">admin@auviatherapy.com</a>
                </div>
              </div>}
              <div className="flex items-start gap-4">
                <div className="loc-fact-icon w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-teal shrink-0 border border-gray-100">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-ink text-sm uppercase tracking-wider">{tr("Hours")}</h4>
                  <p className="text-gray-600 text-sm mt-0.5">{tr("Center: Monday to Friday, 8 AM to 4:30 PM; closed Saturday and Sunday. In-home sessions: 8 AM to 8 PM, every day")}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to={go("/get-started?for=tour#start-form")} className="btn-friendly-primary px-8 py-4 flex items-center gap-2">
                {tr("Book a tour")} <ArrowRight size={18} />
              </Link>
              <a
                href={center.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(centerAddress(center))}` : go('/contact')}
                target="_blank"
                rel="noopener noreferrer"
                className="loc-directions px-8 py-4 bg-white hover:bg-gray-50 border border-gray-200 text-brand-ink rounded-[20px] font-bold transition-all flex items-center gap-2 shadow-sm"
              >
                <Navigation size={18} /> {tr("Get Directions")}
              </a>
            </div>
          </div>

          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="loc-hero-media relative">
            <div className="absolute inset-0 bg-brand-teal/5 rounded-[60px] blur-3xl transform rotate-3" />
            <div className="location-image-frame rounded-[28px] overflow-hidden border-[6px] border-white relative z-10 aspect-[4/3]">
              <img
                src={center.image || "/images/about-kids.webp"}
                alt={`Auvia Behavior Centers ${lang === 'es' ? 'en' : 'in'} ${center.city}`}
                decoding="async" width={800} height={600}
                className="w-full h-full object-cover"
              />
            </div>
            <span aria-hidden="true" className="loc-sticker loc-sticker--pin"><MapPin size={26} strokeWidth={2.25} /></span>
            <span aria-hidden="true" className="loc-sticker loc-sticker--heart"><Heart size={22} strokeWidth={2.25} /></span>
            <span aria-hidden="true" className="loc-sticker loc-sticker--star"><Star size={20} strokeWidth={2.25} /></span>
          </motion.div>
        </div>
      </section>
      </Live>

      <Live>
      {/* CORE HIGHLIGHTS */}
      <section className="loc-why py-20 bg-white border-y border-brand-teal/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-kids font-bold text-brand-ink mb-4">
              {tr("Center details")}
            </h2>
            <p className="text-brand-sage font-medium">
              {tr("We are at 3100 Premier Dr in Las Colinas; look for Suite 208 on the door. If you need help finding us, call (945) 758-1087.")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.00 }} className="loc-why-card p-8 rounded-[32px] bg-brand-cream/50 border border-brand-teal/5 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-sky flex items-center justify-center text-brand-teal">
                <Blocks size={22} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-brand-ink">{tr("Programs")}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {tr("In-clinic ABA, in-home ABA, daily living skills and parent coaching.")}
              </p>
            </motion.div>
            <motion.div initial={{ y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.08 }} className="loc-why-card p-8 rounded-[32px] bg-brand-cream/50 border border-brand-teal/5 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-mint flex items-center justify-center text-brand-teal font-bold text-lg">
                <GraduationCap size={22} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-brand-ink">{tr("Ages")}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {tr("18 months to 16 years (by program): in-clinic ABA from 18 months to 10 years, in-home ABA from 18 months to 16 years.")}
              </p>
            </motion.div>
            <motion.div initial={{ y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.16 }} className="loc-why-card p-8 rounded-[32px] bg-brand-cream/50 border border-brand-teal/5 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-peach/80 flex items-center justify-center text-brand-ink font-bold text-lg">
                <Users size={22} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-brand-ink">{tr("Languages")}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {tr("English and Spanish. Se habla español.")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      </Live>

      <Live>
      {/* INSURANCE MAP */}
      <section className="loc-insurance py-20 px-6 lg:px-12 bg-gradient-to-br from-brand-sky/10 to-brand-peach/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <AuvieSpot pose="card" size={150} className="auvie-spot--perch" />
            <h2 className="text-3xl font-kids font-bold text-brand-ink mb-6">
              {tr("Plans we accept")}
            </h2>
            <p className="text-brand-sage text-base leading-relaxed mb-8 font-medium">
              {tr("We check your benefits, explain them and request authorization for you. Cigna, Wellpoint and TRICARE are in process.")}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {['Texas Medicaid', 'BCBS Medicaid', 'BCBS', 'Aetna', 'Curative'].map(ins => (
                <div key={ins} className="loc-insurer flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-brand-teal flex items-center justify-center text-white shrink-0">
                    <Check size={12} />
                  </div>
                  <span className="text-brand-ink font-bold text-sm">{tr(ins)}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-brand-sage font-medium italic">
              {tr("Book a tour: visit the center, meet a BCBA and ask every question you have. Tours run Monday to Friday between 8 AM and 4:30 PM. Call (945) 758-1087 or use the form to pick a time.")}
            </p>
          </div>

          <div className="loc-map-frame rounded-3xl overflow-hidden border-4 border-white h-[350px] z-0">
            <GoogleCenterMap lang={lang} name={center.name} address={center.address ? centerAddress(center) : ''} />
            <motion.span aria-hidden="true" className="loc-pin-drop" initial={{ y: -80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.8 }} transition={{ type: 'spring', stiffness: 260, damping: 13, delay: 0.25 }}><i /></motion.span>
          </div>
        </div>
      </section>
      </Live>

      <Unapproved>
      {/* FAQ SECTION (FAQPage Schema compatible) */}
      <section className="loc-faq py-20 bg-white">
        <span aria-hidden="true" className="loc-faq-shape loc-faq-shape--a" />
        <span aria-hidden="true" className="loc-faq-shape loc-faq-shape--b" />
        <span aria-hidden="true" className="loc-faq-mark"><HelpCircle size={40} strokeWidth={2.25} /></span>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-kids font-bold text-brand-ink mb-4">
              {tr("Frequently Asked Questions")}
            </h2>
            <p className="text-brand-sage font-medium">
              {tr("Common questions from parents about our Irving center.")}
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="loc-faq-item border border-gray-100 rounded-3xl overflow-hidden transition-all duration-300 bg-brand-cream/20"
              >
                <button
                  id={`location-question-${idx}`} type="button" aria-expanded={activeFaq === idx} aria-controls={`location-answer-${idx}`}
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left outline-none"
                >
                  <span className="text-lg font-bold text-brand-ink">{tr(faq.question)}</span>
                  <ChevronDown
                    size={20}
                    className={`text-brand-teal transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {activeFaq === idx && (
                  <div id={`location-answer-${idx}`} role="region" aria-labelledby={`location-question-${idx}`} className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-50/50 pt-4">
                    {tr(faq.answer)}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      </Unapproved>
    </div>
  );
};
