import '../styles/pages.css';
import React, { useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  ArrowRight, CheckCircle2, Sparkles, Home, Heart,
  ShieldCheck, Zap, Smile, BookOpen, Brain,
  Users, Target, Award, Star, MessageCircle, Utensils, Baby, Compass
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { Seo } from '../site/ui';
import { useText } from '../site/i18n/text';

const Mark = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  const { tr, go } = useText();
  return (
  <motion.span
    className={`bp-mark ${className}`}
    initial={{ backgroundSize: '0% 0.34em' }}
    whileInView={{ backgroundSize: '100% 0.34em' }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
  >
    {children}
  </motion.span>
);
};

const ribbonIcons = [Compass, Star, Home, Heart, Users, Sparkles, Utensils, Smile, BookOpen, Baby];

export const Services = () => {
  const { tr, go, lang } = useText();
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
const pillars = [
    {
      title: "It starts with your child",
      description: "We learn what motivates your child, then teach through play and favorite activities.",
      icon: <Target strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" size={32} />,
      details: ["Discovery, communication and connection", "Auvie and the Auvia characters in our learning materials", "Respect and assent: if your child says no or needs a break, we listen and adapt"]
    },
    {
      title: "Goals you choose with us",
      description: "You and your BCBA agree on goals that matter at home, at school and in the community.",
      icon: <Brain strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" size={32} />,
      details: ["Every plan written by a BCBA after a full assessment", "Delivered by trained therapists (RBTs)", "Reviewed often so it keeps fitting your child"]
    },
    {
      title: "Progress you can see",
      description: "Therapists record data each session; your BCBA reviews it and adjusts the plan.",
      icon: <Heart strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" size={32} />,
      details: ["Data recorded every session", "BCBA reviews and adjusts the plan", "BCBA parent coaching in every plan"]
    }
  ];
  const services = [
    {
      title: "In-Clinic ABA Therapy",
      age: "Ages 18 Months – 10 Years",
      tagline: "At our Las Colinas center",
      description: "Your child works one-on-one with a trained therapist in our Irving center, with BCBA supervision, in a calm space built for learning through play. Social skills practice with peers, like circle time and group play, is part of every day at the center. The center is open Monday to Friday, 8 AM to 4:30 PM, at 3100 Premier Dr, Suite 208.",
      features: [
        "Asking for what they need",
        "Playing and taking turns with peers",
        "Following routines and moving between activities",
        "Skills for preschool and school"
      ],
      image: "/images/aba-therapy-session.webp",
      color: "bg-brand-mint/20",
      icon: <Compass strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" size={24} />
    },
    {
      title: "In-Home ABA Therapy",
      age: "Ages 18 Months – 16 Years",
      tagline: "8 AM to 8 PM, every day",
      description: "Your therapist comes to your home and works inside your family’s real routines: mornings, mealtimes, play, bath and bedtime. Sessions can be scheduled from 8 AM to 8 PM, every day of the week, for homes within about 10 miles of our Las Colinas center (ZIP 75063).",
      features: [
        "Mornings, mealtimes and bedtime",
        "Sessions 8 AM to 8 PM, every day",
        "Irving, Coppell, Farmers Branch and nearby",
        "BCBA supervision and coaching"
      ],
      image: "/images/kids-Therapy.webp",
      color: "bg-[#fff3cd]/40",
      icon: <Home strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" size={24} />
    },
    {
      title: "Daily Living Skills",
      age: "Part of your child’s ABA plan",
      tagline: "Step-by-step routines",
      description: "Everyday routines can be the hardest part of the day. Our BCBAs build step-by-step plans for the routines your family wants help with, at your child’s pace, and we teach them where they happen: at the center, or at home with in-home ABA.",
      features: [
        "Potty training",
        "Dressing",
        "Tooth brushing and hygiene",
        "Bedtime and morning routines"
      ],
      image: "/images/kids-aba.webp",
      color: "bg-brand-lavender",
      icon: <Smile strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" size={24} />
    },
    {
      title: "Parent Coaching",
      age: "Included in every plan",
      tagline: "With your child’s BCBA",
      description: "You know your child best. Every Auvia plan includes BCBA parent coaching, scheduled at your child’s assessment, so you have clear, practical strategies for the moments that matter at home. Your BCBA decides when siblings or other caregivers join.",
      features: [
        "Your child’s goals and progress",
        "Handling challenging moments calmly",
        "Communication in daily routines",
        "School, IEP meetings and transitions"
      ],
      image: "/images/kids-diagnosis.webp",
      color: "bg-brand-peach/30",
      icon: <Heart strokeWidth={1.75} aria-hidden="true" className="text-brand-peach" size={24} />
    }
  ];

  const abaCorePillars = [
    {
      icon: <Target strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" />,
      title: "Evidence-Based",
      text: "ABA is a leading evidence-based approach to autism therapy, supported by decades of scientific research."
    },
    {
      icon: <Brain strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" />,
      title: "Data-Driven",
      text: "Every session is tracked and analyzed to ensure your child is making measurable progress."
    },
    {
      icon: <Heart strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" />,
      title: "Compassionate",
      text: "We prioritize the child's emotional well-being and dignity in every interaction."
    }
  ];

  return (
    <MotionConfig reducedMotion="user">
    <div className="inner-public-page public-page bg-brand-cream min-h-screen relative overflow-x-hidden">
      <Seo path={go("/aba-therapy")} />

      {/* 1. HERO SECTION: colour band with a shaped photo */}
      <section className="svc-hero relative pt-28 lg:pt-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-16 items-center">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="route-title-block max-w-4xl"
        >
          <h1 className="text-display font-kids font-bold text-brand-ink mb-6 lg:mb-8 leading-[0.95] tracking-tighter text-center lg:text-left">
            {tr("ABA therapy for children")} <br className="hidden lg:block" />
            <Mark className="text-brand-teal italic">{tr("in Irving.")}</Mark>
          </h1>

          <p className="svc-hero__lead text-body-main font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0 text-center lg:text-left mb-6">
            {tr("Applied Behavior Analysis (ABA) helps children with autism build communication, social, play and everyday skills, one small step at a time. At Auvia, every plan is written by a Board Certified Behavior Analyst (BCBA) after a full assessment, delivered by trained therapists (RBTs), and reviewed often so it keeps fitting your child. Learn")}{lang === 'en' && <> <Link to="/what-is-aba" className="text-brand-teal underline underline-offset-4">what ABA therapy is</Link> and read <Link to="/clinical-standards" className="text-brand-teal underline underline-offset-4">our clinical standards</Link>.</>}
          </p>
          <div className="svc-hero__note p-4 rounded-2xl font-bold text-sm max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            {tr("No diagnosis yet? Most insurance plans need an autism diagnosis before ABA therapy. We will share diagnosis resources near Irving, including options that accept Medicaid.")}
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="svc-hero__media"
          aria-hidden="true"
        >
          <span className="svc-hero__ring" />
          <img className="svc-hero__photo" src="/images/autism-therapy.webp" alt="" decoding="async" />
          <span className="svc-hero__sticker"><img src="/images/kids-aba.webp" alt="" decoding="async" /></span>
          <span className="svc-hero__chip"><Sparkles strokeWidth={2} aria-hidden="true" size={22} /></span>
          <span className="svc-hero__chip svc-hero__chip--heart"><Heart strokeWidth={2} aria-hidden="true" size={20} /></span>
          <span className="svc-hero__star"><Star strokeWidth={2} aria-hidden="true" size={30} /></span>
        </motion.div>
      </div>
    </section>

      {/* Decorative icon ribbon between the hero and the programs */}
      <div className="svc-ribbon" aria-hidden="true">
        <div className="svc-ribbon__track">
          {[0, 1, 2, 3, 4, 5].map(set => (
            <div key={set} className="svc-ribbon__set">
              {ribbonIcons.map((Icon, i) => (
                <span key={i} className={`svc-ribbon__item svc-ribbon__item--${i % 5}`}>
                  <Icon strokeWidth={2} aria-hidden="true" size={20} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. CORE SERVICES: Rich Interactive Cards */}
      <section className="svc-programs py-12 lg:py-16 px-4 sm:px-6 lg:px-12 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="svc-programs__grid grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-x-10 lg:gap-y-14">
            {services.map((service, idx) => {
              const stacked = idx === 1 || idx === 2;
              return (
              <motion.div
                key={idx}
                initial={{ y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`svc-program svc-program--${idx % 5} flex flex-col gap-6 items-center ${stacked ? 'svc-program--stack lg:gap-8' : `svc-program--wide lg:col-span-2 lg:gap-16 ${idx === 3 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}`}
              >
                <span className="svc-program__num" aria-hidden="true">0{idx + 1}</span>
                <div className={`svc-program__body w-full text-left ${stacked ? '' : 'lg:w-1/2'}`}>
                  <div className="svc-program__age inline-flex items-center gap-3 px-5 lg:px-6 py-2.5 rounded-full text-xs lg:text-xs font-bold font-kids mb-5 lg:mb-6 tracking-widest">
                    {service.icon}
                    {tr(service.age)}
                  </div>
                  <h2 className="text-section font-kids font-bold text-brand-ink mb-4 lg:mb-5 leading-tight">
                    {tr(service.title)}
                  </h2>
                  <p className="svc-program__text text-body-main mb-5 lg:mb-8 leading-relaxed font-medium">
                    {tr(service.description)}
                  </p>

                  <div className="svc-features grid grid-cols-2 gap-2 sm:gap-3 mb-6 lg:mb-9 text-left">
                    {service.features.map(f => (
                      <div key={f} className="svc-feature flex items-center gap-3 text-sm font-bold text-brand-ink font-kids">
                        <div className="svc-feature__tick w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                          <CheckCircle2 strokeWidth={2.25} aria-hidden="true" size={16} />
                        </div>
                        {tr(f)}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-4 lg:gap-7 items-center justify-center sm:justify-start">
                    <button
                      onClick={() => navigate(go('/get-started#start-form'))}
                      className="w-full sm:w-auto bg-brand-ink text-white px-8 lg:px-9 py-3.5 font-kids font-bold text-base lg:text-lg hover:bg-brand-teal flex items-center justify-center gap-3"
                    >
                      {tr("Get started")} <ArrowRight strokeWidth={2} aria-hidden="true" size={20} />
                    </button>
                    <div className="svc-program__badge flex items-center gap-2 font-bold text-xs lg:text-xs uppercase tracking-widest">
                      <ShieldCheck strokeWidth={2} aria-hidden="true" size={18} />
                      {tr("Medicaid welcome")}
                    </div>
                  </div>
                </div>

                <div className={`svc-program__media w-full relative order-first ${stacked ? '' : 'lg:w-1/2 lg:order-none'}`}>
                  <div className="svc-program__photo relative z-10">
                    <img loading="lazy" decoding="async"
                      src={service.image}
                      alt={tr(service.title)}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="svc-program__flower" aria-hidden="true" />
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DEEP DIVE: Understanding ABA Therapy */}
      <section className="svc-focus py-14 lg:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* HEADER AREA */}
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-16 items-center lg:items-end mb-10 lg:mb-12 text-center lg:text-left">
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span className="svc-focus__eyebrow text-xs lg:text-sm font-bold uppercase tracking-[0.2em] font-kids mb-3 lg:mb-4 block">
              {tr("How ABA works at Auvia")}
            </span>
            <h2 className="text-display font-kids font-bold text-brand-ink leading-tight">
              {tr("Play-based,")} <br className="hidden lg:block" />
              <Mark className="text-brand-teal italic">{tr("BCBA-led.")}</Mark>
            </h2>
          </motion.div>

          <motion.p
            initial={{ y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="svc-focus__lead text-lg lg:text-xl font-medium leading-relaxed max-w-lg mx-auto lg:mx-0"
          >
            {tr("Sessions focus on exploring new things, building communication and enjoying time with others, so practice feels familiar and fun.")}
          </motion.p>
        </div>

        {/* PILLARS GRID */}
        <div className="svc-pillars grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`svc-pillar svc-pillar--${idx} rounded-[28px] p-7 lg:p-9 flex flex-col h-full`}
            >
              <div className="svc-pillar__icon w-14 h-14 rounded-full flex items-center justify-center mb-5 lg:mb-6">
                {tr(React.cloneElement(pillar.icon as React.ReactElement, { size: 24 }))}
              </div>

              <h3 className="text-small-heading font-kids font-bold text-brand-ink mb-3 lg:mb-4">{tr(pillar.title)}</h3>
              <p className="svc-pillar__text text-base font-medium mb-5 leading-relaxed">{tr(pillar.description)}</p>

              <div className="svc-pillar__list space-y-3 mb-6 flex-grow text-left">
                {pillar.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-3 text-xs lg:text-sm font-bold text-brand-ink/80 font-kids">
                    <CheckCircle2 strokeWidth={1.75} aria-hidden="true" size={16} className="text-brand-teal shrink-0" />
                    {tr(detail)}
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate(go('/what-is-aba'))}
                className="svc-pillar__more mt-auto self-start flex items-center gap-2 font-bold font-kids group/btn"
              >
                {tr("Learn More")} <ArrowRight strokeWidth={1.75} aria-hidden="true" size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <span className="svc-focus__flower" aria-hidden="true" />
    </section>

      {/* 4. CLINICAL INTEGRITY: Large Quote Section */}
      <section className="svc-quote py-14 lg:py-20 px-6 lg:px-12 relative overflow-hidden">
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <div className="svc-quote__bubble">
            <span className="svc-quote__star"><Star strokeWidth={2} aria-hidden="true" size={26} /></span>
            <span className="svc-quote__chat" aria-hidden="true"><MessageCircle strokeWidth={2} size={22} /></span>
            <h3 className="svc-quote__text font-kids font-bold text-brand-ink italic">
              {tr("BCBAs (Board Certified Behavior Analysts) design and supervise every plan. RBTs (Registered Behavior Technicians) and behavior technicians work one-on-one with your child under BCBA supervision.")}
            </h3>
          </div>
          <div className="svc-quote__by inline-flex flex-row items-center gap-3 sm:gap-4">
            {/* Clinical Professional Image */}
            <picture>
              <source srcSet="/images/kids-team.webp" type="image/webp" />
              <img
                 src="/images/kids-team.webp"
                 alt={tr("Auvia care team")}
                 className="w-14 h-14 lg:w-16 lg:h-16 rounded-full object-cover shrink-0"
                 loading="lazy"
                 decoding="async"
              />
            </picture>
            <div className="text-left">
              <p className="font-bold text-brand-ink font-kids">{tr("Who provides care")}</p>
              <p className="svc-quote__role text-xs lg:text-sm font-bold tracking-widest uppercase">{tr("Auvia does not provide speech or occupational therapy, but your child’s own speech and OT therapists are welcome to hold their sessions at our center.")}</p>
            </div>
          </div>
          {lang === 'es' && <p className="mt-8 text-lg font-bold text-brand-ink">Llame al <a href="tel:+19457581087" className="underline underline-offset-4">(945) 758-1087</a> o llene el formulario. Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.</p>}
        </motion.div>
        <span className="svc-quote__flower" aria-hidden="true" />
      </section>
    </div>
    </MotionConfig>
  );
};
