import '../styles/pages.css';
import { Live, Unapproved } from '../site/review';
import React, { useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import {
  FileText, CheckCircle, ArrowRight, Calendar, Users, Target, Heart,
  BookOpen, Clock, Star, ChevronDown, ChevronUp, Phone, Mail
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../site/ui';
import { useText } from '../site/i18n/text';

export const ParentGuide = () => {
  const { tr, go } = useText();
  const [openSection, setOpenSection] = useState<number | null>(null);

  const timeline = [
    {
      week: "Before start",
      phase: "Getting ready",
      color: "lp-c-sun",
      textColor: "text-brand-teal",
      borderColor: "border-brand-peach/30",
      icon: <Target strokeWidth={1.75} aria-hidden="true" size={26} />,
      description: "Benefits check, tour, BCBA assessment, and your child’s plan sent to your insurance for authorization.",
      steps: [
        "Share reports",
        "Tell us your top goals"
      ]
    },
    {
      week: "Weeks 1–2",
      phase: "Getting to know each other",
      color: "lp-c-sky",
      textColor: "text-brand-teal",
      borderColor: "border-brand-teal/30",
      icon: <Users strokeWidth={1.75} aria-hidden="true" size={26} />,
      description: "Your child meets their therapist, with lots of play so they feel safe.",
      steps: [
        "Share what your child loves",
        "Ask questions"
      ]
    },
    {
      week: "Weeks 3–4",
      phase: "Teaching begins",
      color: "lp-c-leaf",
      textColor: "text-brand-ink",
      borderColor: "border-brand-mint/40",
      icon: <FileText strokeWidth={1.75} aria-hidden="true" size={26} />,
      description: "Teaching begins on the first goals, and data collection starts.",
      steps: [
        "Your first parent coaching session"
      ]
    },
    {
      week: "Weeks 5–8",
      phase: "Routines settle",
      color: "lp-c-grape",
      textColor: "text-white",
      borderColor: "border-brand-ink/20",
      icon: <Clock strokeWidth={1.75} aria-hidden="true" size={26} />,
      description: "Routines settle; your BCBA reviews the data and adjusts the plan.",
      steps: [
        "Practice one strategy at home each week"
      ]
    },
    {
      week: "Weeks 9–12",
      phase: "Progress review",
      color: "lp-c-sun",
      textColor: "text-brand-teal",
      borderColor: "border-brand-peach/30",
      icon: <Star strokeWidth={1.75} aria-hidden="true" size={26} />,
      description: "A progress review with you, and next goals agreed together.",
      steps: [
        "Second-month coaching",
        "Tell us what has changed at home"
      ]
    },
    {
      week: "Ongoing",
      phase: "Growing together",
      color: "lp-c-sky",
      textColor: "text-brand-teal",
      borderColor: "border-brand-teal/30",
      icon: <Heart strokeWidth={1.75} aria-hidden="true" size={26} />,
      description: "Regular plan updates and reauthorization with your insurance.",
      steps: [
        "Keep sharing wins and worries"
      ]
    }
  ];

  const checklistItems = {
    "Before Day 1": [
      "Your child’s autism diagnosis report",
      "Your insurance card",
      "Any reports from other therapists or school, if you have them",
      "Your top goals for your child"
    ],
    "What to Expect at the Center": [
      "Arrival and a calm start",
      "Play-based learning with Auvie and friends",
      "Circle time, snack and social time",
      "Group play with peers",
      "Quiet time",
      "A short update for you at pick-up"
    ],
    "Questions to Ask Your BCBA": [
      "What are my child's top 3 priority goals?",
      "How will I see progress at home?",
      "What can I do during therapy at home?",
      "How often will the plan be updated?",
      "How do you handle challenging behaviors?",
      "What does a typical therapy session look like?"
    ]
  };

  const faqs = [
    {
      q: "How many hours of therapy does my child need?",
      a: "Your BCBA recommends hours after the assessment, based on your child’s goals, and your insurance approves them."
    },
    {
      q: "Will I be involved?",
      a: "Yes. Every Auvia plan includes BCBA coaching with parents, and your first coaching session happens in the first month."
    },
    {
      q: "What if my child has a hard time at first?",
      a: "In the first two weeks, your child gets to know their therapist through lots of play, so the center feels safe and fun. Teaching on the first goals begins in weeks three and four."
    },
    {
      q: "How long will my child need ABA therapy?",
      a: "Every child moves at their own pace; your BCBA will explain what progress looks like for your child. Plans are updated regularly and reauthorized with your insurance."
    },
    {
      q: "How do I know therapy is working?",
      a: "Therapists record data every session. Your BCBA reviews it, adjusts the plan and walks you through it during your coaching sessions. In weeks 9 to 12 we review progress with you and agree on next goals."
    }
  ];

  const tips = [
    { icon: <Heart strokeWidth={1.75} aria-hidden="true" size={20} />, tip: "Share what your child loves. Favorite activities make learning rewarding." },
    { icon: <Clock strokeWidth={1.75} aria-hidden="true" size={20} />, tip: "Practice one strategy at home each week, so new skills carry over to home." },
    { icon: <BookOpen strokeWidth={1.75} aria-hidden="true" size={20} />, tip: "Come to your coaching sessions with questions, wins and hard moments." },
    { icon: <Users strokeWidth={1.75} aria-hidden="true" size={20} />, tip: "Tell us what has changed at home, so your BCBA can adjust the plan." },
    { icon: <Star strokeWidth={1.75} aria-hidden="true" size={20} />, tip: "Every child moves at their own pace. Keep sharing wins and worries." }
  ];

  return (
    <MotionConfig reducedMotion="user">
    <div className="lp inner-public-page public-page pt-28 lg:pt-36 pb-20 lg:pb-24 bg-brand-cream min-h-screen overflow-x-hidden">
      <Live>
      <Seo path={go("/first-90-days")} />
      </Live>

      {/* Background */}
      <div className="blob-bg w-[500px] h-[500px] bg-brand-mint/15 top-[-5%] right-[-10%]" />
      <div className="blob-bg w-[400px] h-[400px] bg-brand-peach/20 bottom-[10%] left-[-10%]" />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-12 relative z-10">

        <Live>
        {/* Hero */}
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="route-title-block text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-peach/20 text-brand-ink text-xs font-bold uppercase tracking-widest mb-6">
            <FileText strokeWidth={1.75} aria-hidden="true" size={14} className="text-brand-teal" />
            {tr("New Family Guide")}
          </div>
          <h1 className="text-display font-kids font-bold text-brand-ink mb-6 leading-tight">
            {tr("What to expect in your child’s")} <span className="lp-squig text-brand-teal italic">{tr("first 90 days of ABA")}</span>
          </h1>
          <p className="text-lg md:text-xl lp-text font-medium leading-relaxed max-w-2xl mx-auto mb-8">
            {tr("What to expect in your child’s first 90 days of ABA, week by week, and how you take part. Every child moves at their own pace; your BCBA will explain what progress looks like for your child.")}
          </p>
          <Link to={go("/get-started#start-form")} className="lp-btn lp-btn--teal group self-center">
            {tr("Get started")} <ArrowRight strokeWidth={1.75} aria-hidden="true" size={20} />
          </Link>
        </motion.div>
        </Live>

        <Live>
        {/* 90-Day Timeline */}
        <section className="mb-16 lg:mb-20">
          <div className="lp-head">
            <h2 className="text-section font-kids font-bold text-brand-ink">{tr("Your 90-Day Roadmap")}</h2>
            <p className="text-brand-sage font-medium">{tr("What happens, and what you do, from before the first session through the first 90 days.")}</p>
          </div>
          <div className="lp-road space-y-6">
            {timeline.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                className={`lp-phase ${phase.color}`}
              >
                <button
                  className="w-full text-left flex items-center"
                  type="button" id={`guide-phase-${index}`} aria-expanded={openSection === index} aria-controls={`guide-details-${index}`} onClick={() => setOpenSection(openSection === index ? null : index)}
                >
                  <div className="lp-chip lp-chip--sq self-start sm:self-center">
                    {phase.icon}
                  </div>
                  <div className="lp-phase__text flex-1 min-w-0">
                    <span className="lp-phase__week">{tr(phase.week)}</span>
                    <h3 className="text-xl sm:text-2xl font-kids font-bold text-brand-ink">{tr(phase.phase)}</h3>
                    <p className="lp-phase__desc lp-text font-medium text-sm mt-1">{tr(phase.description)}</p>
                  </div>
                  <div className="lp-phase__caret self-start sm:self-center">
                    {openSection === index ? <ChevronUp strokeWidth={2} aria-hidden="true" size={20} /> : <ChevronDown strokeWidth={2} aria-hidden="true" size={20} />}
                  </div>
                </button>
                {(
                  <motion.div
                    hidden={openSection !== index} id={`guide-details-${index}`} role="region" aria-labelledby={`guide-phase-${index}`} initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-6 sm:px-8 pb-7"
                  >
                    <ul className="space-y-3 mt-6">
                      {phase.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle strokeWidth={2} aria-hidden="true" size={18} className="text-brand-teal shrink-0 mt-0.5" />
                          <span className="lp-text font-medium">{tr(step)}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </section>
        </Live>

        <Unapproved>
        {/* Checklists */}
        <section className="mb-16 lg:mb-20">
          <div className="lp-head">
            <h2 className="text-section font-kids font-bold text-brand-ink">{tr("Your Preparation Checklists")}</h2>
            <p className="text-brand-sage font-medium">{tr("Be ready. Feel confident. We've got you covered.")}</p>
          </div>
          <div className="lp-snap lp-snap--clip lp-tilt grid md:grid-cols-3 gap-6 md:pt-4">
            {Object.entries(checklistItems).map(([title, items], index) => (
              <motion.div
                key={index}
                initial={{ y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
              >
                <div className={`lp-block lp-block--lift lp-clip !p-7 !pt-10 ${['lp-c-sky', 'lp-c-leaf', 'lp-c-grape'][index % 3]}`}>
                  <h3 className="text-xl font-kids font-bold text-brand-ink mb-5">{tr(title)}</h3>
                  <ul className="space-y-3">
                    {items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle strokeWidth={2} aria-hidden="true" size={17} className="text-brand-ink shrink-0 mt-0.5" />
                        <span className="font-semibold text-sm">{tr(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        </Unapproved>

        <Unapproved>
        {/* Parent Tips */}
        <section className="mb-16 lg:mb-20">
          <div className="lp-cta lp-c-sun !text-left max-md:!px-4 md:!p-12">
            <span aria-hidden="true" className="lp-flower" style={{ '--c': 'var(--coral)', '--s': '110px', right: '-30px', top: '-30px' } as React.CSSProperties} />
            <span aria-hidden="true" className="lp-flower lp-flower--float" style={{ '--c': '#ffffff', '--s': '70px', left: '-20px', bottom: '40px', opacity: 0.7 } as React.CSSProperties} />
            <span aria-hidden="true" className="lp-spark" style={{ '--c': '#ffffff', '--s': '30px', left: '7%', top: '30px' } as React.CSSProperties} />
            <h2 className="text-section font-kids font-bold text-brand-ink mb-3 text-center relative">{tr("5 tips for your first months")}</h2>
            <p className="font-medium text-center mb-8 relative">{tr("Small habits that help new skills grow at home.")}</p>
            <div className="lp-zig space-y-4 relative">
              {tips.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="lp-row lp-row--top !font-medium"
                >
                  <div className={`lp-chip lp-chip--sm ${['lp-chip-coral', 'lp-chip-sky', 'lp-chip-leaf', 'lp-chip-grape', 'lp-chip-sun'][index % 5]}`}>
                    {item.icon}
                  </div>
                  <p className="font-medium leading-relaxed self-center">{tr(item.tip)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        </Unapproved>

        <Unapproved>
        {/* FAQs */}
        <section className="mb-16 lg:mb-20">
          <div className="lp-head">
            <h2 className="text-section font-kids font-bold text-brand-ink">{tr("Frequently Asked Questions")}</h2>
            <p className="text-brand-sage font-medium">{tr("The questions every new family asks — answered honestly.")}</p>
          </div>
          <div className="lp-qa-cols space-y-7">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="lp-faq lp-qa"
              >
                <h4 className="text-xl font-kids font-bold text-brand-ink mb-3">{tr(faq.q)}</h4>
                <p className="font-medium leading-relaxed">{tr(faq.a)}</p>
              </motion.div>
            ))}
          </div>
        </section>
        </Unapproved>

        <Live>
        {/* CTA */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lp-cta lp-c-teal"
        >
          <span aria-hidden="true" className="lp-flower" style={{ '--c': 'var(--sun)', '--s': '110px', left: '-28px', top: '-28px' } as React.CSSProperties} />
          <span aria-hidden="true" className="lp-flower lp-flower--float" style={{ '--c': 'var(--coral)', '--s': '72px', right: '5%', bottom: '-18px' } as React.CSSProperties} />
          <div className="relative z-10">
            <h2 className="text-section font-kids font-bold mb-4">{tr("Ready to Begin?")}</h2>
            <p className="text-lg mb-8 max-w-xl mx-auto">
              {tr("Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days.")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={go("/get-started#start-form")}
                className="lp-btn"
              >
                {tr("Get started")} <ArrowRight strokeWidth={1.75} aria-hidden="true" size={20} />
              </Link>
              <a
                href="tel:9457581087"
                className="lp-btn lp-btn--ghost"
              >
                <Phone strokeWidth={1.75} aria-hidden="true" size={20} /> (945) 758-1087
              </a>
            </div>
            <p className="text-sm mt-6">{tr("Our team will reach out within 24 hours on business days.")}</p>
          </div>
        </motion.div>
        </Live>
      </div>
    </div>
    </MotionConfig>
  );
};
