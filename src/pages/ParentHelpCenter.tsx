import '../styles/pages.css';
import { Live, Unapproved } from '../site/review';
import React from 'react';
import { motion, MotionConfig } from 'motion/react';
import {
  BookOpen,
  Heart,
  Shield,
  ClipboardList,
  Users,
  ArrowRight,
  FileText,
  MessageCircle,
  Sparkles, Brain
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../site/ui';
import { useText } from '../site/i18n/text';

export const ParentHelpCenter = () => {
  const { tr, go, lang } = useText();
  const resources = [
    {
      title: "Understanding autism",
      description: "Common signs, screening and next steps.",
      icon: <Brain strokeWidth={1.75} aria-hidden="true" />,
      link: "/what-is-autism",
      bgColor: "lp-c-sky"
    },
    {
      title: "What is ABA therapy?",
      description: "How ABA works, who provides it and what to expect.",
      icon: <Heart strokeWidth={1.75} aria-hidden="true" />,
      link: "/what-is-aba",
      bgColor: "lp-c-leaf"
    },
    {
      title: "Insurance and Medicaid",
      description: "Plans we accept and how the benefits check works.",
      icon: <Shield strokeWidth={1.75} aria-hidden="true" />,
      link: "/insurance",
      bgColor: "lp-c-grape"
    },
    {
      title: "How to start ABA at Auvia",
      description: "Four steps from first call to first session.",
      icon: <ClipboardList strokeWidth={1.75} aria-hidden="true" />,
      link: "/get-started",
      bgColor: "lp-c-coral"
    }
  ];

  const faqs = [
    { q: "What is ABA therapy?", a: "A therapy that teaches skills in small, clear steps and uses praise and favorite activities to make learning rewarding. At Auvia it is play-based and planned by a BCBA around your child’s goals." },
    { q: "What ages do you serve?", a: "In-clinic ABA from 18 months to 10 years and in-home ABA from 18 months to 16 years. Social skills practice with peers is part of our in-clinic sessions." },
    { q: "Do you accept Medicaid?", a: "Yes. We accept Texas Medicaid and BCBS Medicaid, as well as BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process." },
    { q: "Does my child need a diagnosis first?", a: "Most insurance plans require an autism diagnosis before ABA starts. If your child does not have one, we can share diagnosis resources near Irving." },
    { q: "How many hours a week will my child need?", a: "It depends on your child’s needs and goals. Your BCBA recommends hours after the assessment, and your insurance approves them." },
    { q: "Is there a waitlist?", a: "Not right now. Once we check your benefits and your insurance approves your child’s plan, therapy can begin." },
    { q: "Do you offer services in Spanish?", a: "Yes. Our intake team speaks Spanish, so you can call us or fill out the form in Spanish." },
    { q: "What are your hours?", a: "Our Irving center is open Monday to Friday, 8 AM to 4:30 PM, and closed on weekends. In-home sessions can be scheduled from 8 AM to 8 PM, every day of the week." },
    { q: "How will I know my child is making progress?", a: "Therapists record data every session. Your BCBA reviews it with you during your coaching sessions." },
    { q: "Do you work with my child’s school or other therapists?", a: "Yes. With your permission we coordinate with teachers, therapists and your pediatrician, and can help you prepare for IEP meetings. Auvia does not provide speech or occupational therapy, but your child’s own speech and OT therapists are welcome to hold sessions at our center." },
    { q: "Is ABA therapy safe and respectful?", a: "Our clinicians follow the Behavior Analyst Certification Board (BACB) ethics code and put your child’s comfort and willingness to take part first." },
    { q: "How do I get started?", a: "Call (945) 758-1087 or fill out the form. Our team reaches out within 24 hours on business days, checks your insurance and sets up a tour." }
  ];

  return (
    <MotionConfig reducedMotion="user">
    <div className="lp inner-public-page public-page pt-28 lg:pt-36 pb-20 lg:pb-24 relative overflow-x-hidden min-h-screen">
      <Live>
      <Seo path={go("/faq")} />
      </Live>
      {/* Background Ornaments */}
      <div className="blob-bg w-[500px] h-[500px] bg-brand-mint/20 top-[-10%] right-[-10%]" />
      <div className="blob-bg w-[400px] h-[400px] bg-brand-peach/20 bottom-[10%] left-[-10%]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Live>
        {/* Hero Section */}
        <div className="route-title-block max-w-3xl mb-12 lg:mb-16">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold uppercase tracking-widest mb-6"
          >
            <BookOpen strokeWidth={1.75} aria-hidden="true" size={14} />
            {tr("Parent resources")}
          </motion.div>
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-display font-kids font-bold text-brand-ink mb-8 leading-tight"
          >
            {tr("ABA therapy questions")} <span className="lp-squig text-brand-teal italic">{tr("from Irving parents")}</span>
          </motion.h1>
          {lang === 'en' && <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl lp-text font-medium leading-relaxed"
          >
            {tr("Clear, practical guides for families in Irving and nearby cities, from your first questions about autism to your first months of ABA therapy.")}
          </motion.p>}
        </div>
        </Live>

        <Unapproved>
        {/* Categories Grid */}
        <div className="lp-snap lp-snap--24 lp-tilt lp-count grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 lg:mb-20">
          {resources.map((item, index) => (
            <motion.div
              key={index}
              initial={{ y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
            >
              <Link to={go(item.link)} className={`lp-block lp-block--lift lp-block--clip ${item.bgColor} flex flex-col !p-7`}>
                <span aria-hidden="true" className="lp-flower" style={{ '--c': '#ffffff', '--s': '130px', right: '-36px', top: '-40px', opacity: 0.45 } as React.CSSProperties} />
                <span aria-hidden="true" className="lp-num" />
                <div className="lp-chip relative mb-5">
                  {tr(React.cloneElement(item.icon as React.ReactElement, { size: 26 }))}
                </div>
                <h3 className="lp-h3 relative font-kids font-bold text-brand-ink mb-3">
                  {tr(item.title)}
                </h3>
                <p className="relative font-medium leading-relaxed mb-5">
                  {tr(item.description)}
                </p>
                <div className="relative mt-auto flex items-center gap-2 text-brand-ink font-bold text-sm">
                  {tr("Learn more")} <span className="lp-go"><ArrowRight strokeWidth={2} aria-hidden="true" size={16} /></span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        </Unapproved>

        <Unapproved>
        {/* Therapy Experience Section */}
        <section className="mb-16 lg:mb-20">
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div initial={{ y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="lp-block lp-block--clip lp-c-lav lp-sh-grape md:!p-11">
                <span aria-hidden="true" className="lp-flower lp-flower--float" style={{ '--c': 'var(--grape)', '--s': '76px', right: '-18px', bottom: '-18px' } as React.CSSProperties} />
                <div aria-hidden="true" className="lp-photo lp-photo--circle lp-peek lp-sh-grape">
                  <img src="/images/kids-diagnosis.webp" alt="" loading="lazy" decoding="async" />
                </div>
                <h2 className="text-section font-kids font-bold text-brand-ink mb-5 relative pr-20 md:pr-28 md:min-h-[84px]">{tr("What is Autism Like?")}</h2>
                <p className="text-lg mb-7 leading-relaxed relative">
                  {tr("Autism affects how a child communicates, plays and experiences the world. Every child with autism is different, with their own strengths and needs.")}
                </p>
                <ul className="lp-bullets mb-7" style={{ '--dot': 'var(--grape)' } as React.CSSProperties}>
                  <li>
                    {tr("Common signs parents notice")}
                  </li>
                  <li>
                    {tr("Screening at 18 and 24 months")}
                  </li>
                  <li>
                    {tr("How diagnosis works")}
                  </li>
                </ul>
                <Link to={go("/what-is-autism")} className="lp-link">
                  {tr("Understanding autism")} <ArrowRight strokeWidth={2} aria-hidden="true" size={16} />
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="lp-block lp-block--clip lp-c-mint lp-sh-leaf md:!p-11">
                <span aria-hidden="true" className="lp-flower lp-flower--float" style={{ '--c': 'var(--coral)', '--s': '76px', right: '-18px', bottom: '-18px' } as React.CSSProperties} />
                <div aria-hidden="true" className="lp-photo lp-photo--circle lp-peek lp-sh-coral">
                  <img src="/images/kids-Therapy.webp" alt="" loading="lazy" decoding="async" />
                </div>
                <h2 className="text-section font-kids font-bold text-brand-ink mb-5 relative pr-20 md:pr-28 md:min-h-[84px]">{tr("What is ABA Therapy Like?")}</h2>
                <p className="text-lg mb-7 leading-relaxed relative">
                  {tr("At Auvia, ABA is play-based and planned by a BCBA around your child’s goals. Your child works one-on-one with a trained therapist, and you get BCBA coaching in every plan.")}
                </p>
                <ul className="lp-bullets mb-7">
                  <li>
                    {tr("Play-based sessions")}
                  </li>
                  <li>
                    {tr("Progress measured every session")}
                  </li>
                  <li>
                    {tr("Parents are part of the team")}
                  </li>
                </ul>
                <Link to={go("/what-is-aba")} className="lp-link">
                  {tr("What is ABA therapy?")} <ArrowRight strokeWidth={2} aria-hidden="true" size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
        </Unapproved>

        <Unapproved>
        {/* Featured Guide Section */}
        <motion.section initial={{ y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="lp-cta lp-c-sky !text-left mb-16 lg:mb-20 md:!p-14">
          <span aria-hidden="true" className="lp-flower" style={{ '--c': 'var(--sun)', '--s': '130px', right: '-36px', top: '-36px' } as React.CSSProperties} />
          <span aria-hidden="true" className="lp-spark" style={{ '--c': '#ffffff', '--s': '32px', left: '46%', top: '26px' } as React.CSSProperties} />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <div className="lp-tag mb-5">
                <FileText strokeWidth={1.75} aria-hidden="true" size={14} />
                {tr("New Family Guide")}
              </div>
              <h2 className="text-section font-kids font-bold mb-5">{tr("What to expect in your")} <span className="text-brand-teal italic">{tr("first 90 days.")}</span></h2>
              <p className="text-lg mb-8 leading-relaxed max-w-xl">
                {tr("What happens week by week in your child’s first 90 days of ABA therapy at Auvia, and how you take part.")}
              </p>
              <Link to={go("/first-90-days")} className="lp-btn lp-btn--teal">
                {tr("View Family Guide")} <ArrowRight strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
            <div className="relative">
              <div className="lp-block lp-c-white lp-sh-coral -rotate-1">
                <div className="lp-mini-road space-y-5">
                  <div className="flex gap-4 items-center">
                    <div className="lp-chip lp-chip--sq lp-chip-sun">
                      <Users strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="lp-strong font-bold text-lg">{tr("Family Success Roadmap")}</p>
                      <p className="text-sm">{tr("Week 1: Initial Assessment & Observation")}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="lp-chip lp-chip--sq lp-chip-coral">
                      <MessageCircle strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="lp-strong font-bold text-lg">{tr("Personalized Matching")}</p>
                      <p className="text-sm">{tr("Week 2: BCBA & RBT Introduction")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
        </Unapproved>

        {/* FAQs */}
        <section id="common-questions" className="max-w-4xl mx-auto">
          <div className="lp-head">
            <Live>
            <h2 className="text-section font-kids font-bold text-brand-ink">{tr("Common Questions")}</h2>
            </Live>
            <Unapproved>
            <p className="text-brand-sage font-medium">{tr("Quick answers to help you navigate your options.")}</p>
            </Unapproved>
          </div>
          <Live>
          <div className="lp-talk space-y-7">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="lp-faq lp-qa"
              >
                <h4 className="text-xl font-kids font-bold text-brand-ink mb-3">{tr(faq.q)}</h4>
                <p className="font-medium leading-relaxed">{tr(faq.a)}</p>
              </motion.div>
            ))}
          </div>
          {lang === 'es' && <p className="mt-10 text-center text-lg font-medium"><strong>¿Tiene otra pregunta?</strong> Llame al <a href="tel:+19457581087" className="font-bold underline underline-offset-4">(945) 758-1087</a>. Le atendemos en español.</p>}
          </Live>
        </section>
      </div>
    </div>
    </MotionConfig>
  );
};
