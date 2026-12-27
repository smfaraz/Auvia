import '../styles/pages.css';
import React from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Phone, FileText, Clock } from 'lucide-react';

const PLANS = [
  { name: 'Texas Medicaid', accepted: true },
  { name: 'BCBS Medicaid', accepted: true },
  { name: 'Blue Cross Blue Shield of Texas', accepted: true },
  { name: 'Aetna (commercial)', accepted: true },
  { name: 'Curative', accepted: true },
  { name: 'Cigna', accepted: false },
  { name: 'Wellpoint', accepted: false },
  { name: 'TRICARE', accepted: false },
];
import { useNavigate, Link } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import { Seo, postIsLive } from '../site/ui';
import { AuvieSpot } from '../components/auvie/Auvie';
import { Scene } from '../components/auvie/scenes';
import { useText } from '../site/i18n/text';

export const Insurance = () => {
  const { tr, go, lang } = useText();
  const navigate = useNavigate();

  return (
    <MotionConfig reducedMotion="user">
    <div className="inner-public-page public-page ic-page pt-20 lg:pt-24 pb-16 lg:pb-24 bg-brand-cream overflow-x-hidden min-h-screen">
      <Seo path={go("/insurance")} />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="blob-bg w-[500px] h-[500px] bg-brand-sky top-[-10%] right-[-10%]" />
        
        <div className="ic-hero-grid">
        <div className="route-title-block max-w-4xl mb-12 lg:mb-20 relative z-10 text-center lg:text-left">
          <span className="text-brand-teal text-xs md:text-sm font-bold uppercase tracking-widest mb-6 block font-kids">{tr("Insurance and Medicaid")}</span>
          <h1 className="text-display font-kids font-bold text-brand-ink mb-8 lg:mb-10 leading-tight">
            {tr("Insurance for ABA therapy:")} <br className="hidden lg:block" />
            <span className="text-brand-teal italic">{tr("Medicaid welcome.")}</span>
          </h1>
          <p className="text-body-main text-brand-sage font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {tr("Paperwork should not stand between your child and care. We check your benefits, explain what your plan covers in plain words, and request authorization for you, at no cost and with no obligation.")}
          </p>
        </div>

        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="ic-hero-photo"
        >
          <img src="/images/kids-insurance.webp" alt="" decoding="async" />
        </motion.div>
        </div>

        <div className="ic-ins-bento grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 relative z-10">
          <span aria-hidden="true" className="ic-deco ic-deco--star ic-ins-deco-a" />
          <span aria-hidden="true" className="ic-deco ic-deco--squiggle ic-ins-deco-b" />
          <span aria-hidden="true" className="ic-deco ic-deco--heart ic-ins-deco-c" />
          <motion.div
            initial={{ y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="ic-panel ic-panel--white p-6 sm:p-8 lg:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck strokeWidth={1.75} aria-hidden="true" className="text-brand-teal" size={28} />
              <h2 className="text-section font-kids font-bold text-brand-ink">{tr("Plans we accept")}</h2>
              <AuvieSpot pose="card" size={150} className="insurance-auvie" />
            </div>
            <p className="text-brand-sage text-sm mb-8 font-medium">
              {tr("Don’t see your plan? Call us anyway. Coverage depends on your plan and on medical necessity, and we will tell you clearly what we find.")}
            </p>
            <div className="ic-payers grid grid-cols-2 gap-3">
              {PLANS.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.15 + i * 0.04, ease: [0.34, 1.4, 0.64, 1] }}
                  className="ic-payer flex items-center gap-2.5"
                >
                  {plan.accepted
                    ? <CheckCircle2 strokeWidth={1.75} aria-hidden="true" size={16} className="text-brand-teal shrink-0" />
                    : <Clock strokeWidth={1.75} aria-hidden="true" size={16} className="text-brand-sage shrink-0" />}
                  <span className="text-brand-ink font-bold font-kids text-sm">
                    {tr(plan.name)}
                    <span className="block text-xs font-semibold text-brand-sage">{plan.accepted ? tr('Accepted') : tr('In process: call us')}</span>
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 space-y-4 text-sm">
              <div>
                <h3 className="font-kids font-bold text-brand-ink text-base mb-1">{tr("Does Texas Medicaid cover ABA therapy?")}</h3>
                <p className="text-brand-sage font-medium leading-relaxed">{tr("Yes. Texas Medicaid has covered ABA therapy for eligible children with autism since February 2022. Your child needs an autism diagnosis and prior authorization from the plan; we handle the authorization request with you.")}</p>
                {postIsLive('/blog/texas-medicaid-aba-therapy') && <p className="mt-2"><Link to={go("/blog/texas-medicaid-aba-therapy")} className="text-brand-teal underline underline-offset-4 font-semibold">{tr("Does Texas Medicaid cover ABA therapy? (full guide)")}</Link></p>}
              </div>
              <div>
                <h3 className="font-kids font-bold text-brand-ink text-base mb-1">{tr("Is there a private-pay option?")}</h3>
                <p className="text-brand-sage font-medium leading-relaxed">{tr("Not at this time. Auvia services are covered through the insurance plans listed above. If your plan is in process, call us and we will tell you where things stand.")}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="ic-panel ic-panel--teal bg-brand-teal text-white p-6 sm:p-8 lg:p-10"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <FileText strokeWidth={1.75} aria-hidden="true" size={28} />
                <h2 className="text-section font-kids font-bold">{tr("How the benefits check works")}</h2>
              </div>
              <p className="text-white/90 mb-6 leading-relaxed font-medium">
                {tr("Free, with no obligation. Here is what happens:")}
              </p>
              <ol className="space-y-3 mb-8 text-sm text-white/80 font-medium">
                <li className="flex items-start gap-2"><span className="font-bold shrink-0">1.</span> {tr("Share your insurance card and your child’s diagnosis report.")}</li>
                <li className="flex items-start gap-2"><span className="font-bold shrink-0">2.</span> {tr("We contact your plan and confirm coverage, deductible and copays.")}</li>
                <li className="flex items-start gap-2"><span className="font-bold shrink-0">3.</span> {tr("We explain your costs before anything starts.")}</li>
                <li className="flex items-start gap-2"><span className="font-bold shrink-0">4.</span> {tr("We submit the authorization request and keep you updated.")}</li>
              </ol>
              {lang === 'es' && <p className="mb-6 font-medium text-white/90"><strong>¿Preguntas sobre su seguro?</strong> Llame al (945) 758-1087. Le atendemos en español.</p>}
            </div>
            <Scene name="card" className="ic-panel__scene" />
            <div className="ic-panel__actions flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4">
              <button 
                onClick={() => navigate(go('/get-started#start-form'))} 
                className="ic-btn-sun px-8 py-4 font-kids font-bold flex items-center justify-center gap-2"
              >
                {tr("Start your benefits check")} <ArrowRight strokeWidth={1.75} aria-hidden="true" size={18} />
              </button>
              <a 
                href="tel:9457581087" 
                className="ic-btn-ghost px-6 py-4 font-kids font-bold flex items-center justify-center gap-2"
              >
                <Phone strokeWidth={1.75} aria-hidden="true" size={18} /> (945) 758-1087
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
};

