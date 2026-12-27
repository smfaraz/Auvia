import '../styles/pages.css';
import React from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Phone, Mail, MapPin, ArrowRight, Stethoscope } from 'lucide-react';
import { Seo, StartCard } from '../site/ui';
import { useText } from '../site/i18n/text';

export const Contact = () => {
  const { tr, go, lang } = useText();
  return (
    <MotionConfig reducedMotion="user">
    <div className="inner-public-page public-page ic-page pt-20 lg:pt-24 bg-brand-cream overflow-x-hidden min-h-screen">
      <Seo path={go("/contact")} />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="blob-bg w-[500px] h-[500px] bg-brand-sky top-[-10%] right-[-10%]" />

        <div className="ic-hero-grid">
        <div className="route-title-block max-w-4xl mb-12 lg:mb-20 relative z-10">
          <span className="text-brand-teal text-sm font-bold uppercase tracking-widest mb-6 block font-kids">{tr("Connect with Us")}</span>
          <h1 className="text-display font-kids font-bold text-brand-ink mb-10 leading-tight">
            {tr("Contact Auvia")} <br />
            <span className="text-brand-teal italic">{tr("Behavior Centers in Irving.")}</span>
          </h1>
          <p className="text-xl text-brand-sage font-medium leading-relaxed max-w-2xl">
            {tr("Call (945) 758-1087 or send the form. Our team will reach out within 24 hours on business days. Prefer Spanish? Se habla español.")}
          </p>
        </div>

        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="ic-hero-photo"
        >
          <img src="/images/kids-team.webp" alt="" decoding="async" />
        </motion.div>
        </div>
      </div>

      <div className="vform-band ic-contact-band">
        <span aria-hidden="true" className="ic-deco ic-deco--flower ic-con-deco-a" />
        <span aria-hidden="true" className="ic-deco ic-deco--star ic-con-deco-b" />
        <span aria-hidden="true" className="ic-deco ic-deco--squiggle ic-con-deco-c" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start relative z-10">
          {/* Contact Form */}
          <motion.div
            initial={{ y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="vform-card relative"
          >
            <p className="text-brand-sage font-medium mb-4">{tr("Prefer Spanish? Choose Español on the form.")}</p>
            <StartCard lang={lang} bare />
          </motion.div>

          {/* Contact Info */}
          <div className="ic-contact-info space-y-8">
            <div>
              <h2 className="text-section font-kids font-bold text-brand-ink mb-6">{tr("Get in Touch")}</h2>
              <div className="space-y-4">
                <motion.div initial={{ x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0 }} className="ic-touch-card flex items-start gap-4 sm:gap-5">
                  <div className="ic-chip w-14 h-14 rounded-2xl bg-brand-mint text-brand-teal flex items-center justify-center shrink-0 shadow-sm">
                    <Phone strokeWidth={1.75} aria-hidden="true" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-kids font-bold text-brand-ink mb-2">{tr("Call Us")}</h4>
                    <p className="text-brand-sage text-sm mb-3 font-medium">{tr("Center hours: Monday to Friday, 8 AM to 4:30 PM; closed Saturday and Sunday. In-home sessions: 8 AM to 8 PM, every day.")}</p>
                    <a href="tel:9457581087" className="text-brand-teal font-bold text-lg hover:text-brand-ink transition-colors font-kids">(945) 758-1087</a>
                  </div>
                </motion.div>
                <motion.div initial={{ x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.08 }} className="ic-touch-card flex items-start gap-4 sm:gap-5">
                  <div className="ic-chip w-14 h-14 rounded-2xl bg-brand-peach text-brand-teal flex items-center justify-center shrink-0 shadow-sm">
                    <Mail strokeWidth={1.75} aria-hidden="true" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-kids font-bold text-brand-ink mb-2">{tr("Email Us")}</h4>
                    <p className="text-brand-sage text-sm mb-3 font-medium">{tr("We reply within 24 hours on business days.")}</p>
                    <a href="mailto:admin@auviatherapy.com" className="text-brand-teal font-bold text-lg hover:text-brand-ink transition-colors font-kids">admin@auviatherapy.com</a>
                  </div>
                </motion.div>
                <motion.div initial={{ x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.16 }} className="ic-touch-card flex items-start gap-4 sm:gap-5">
                  <div className="ic-chip w-14 h-14 rounded-2xl bg-brand-lavender text-brand-teal flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin strokeWidth={1.75} aria-hidden="true" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-kids font-bold text-brand-ink mb-2">{tr("Visit Us")}</h4>
                    <p className="text-brand-sage text-sm mb-3 font-medium">{tr("Our center is in Las Colinas; look for Suite 208 on the door.")}</p>
                    <p className="text-brand-ink font-bold text-sm font-kids">{tr("3100 Premier Dr, Suite 208, Irving, TX 75063")}</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div initial={{ y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="ic-referral">
              <div aria-hidden="true" className="ic-referral__badge"><Stethoscope strokeWidth={1.75} size={30} /></div>
              <h3 className="text-2xl font-kids font-bold text-brand-ink mb-4">{tr("Refer a family to Auvia")}</h3>
              <p className="text-brand-sage leading-relaxed mb-8 font-medium">
                {tr("For pediatricians, evaluators, schools and therapists near Irving. Send a referral and we contact the family, check their insurance, and keep you updated with their consent. Our team responds to every referral within 24 hours on business days.")}
              </p>
              <a href="mailto:admin@auviatherapy.com?subject=Patient%20Referral" className="ic-referral__link font-bold text-sm font-kids inline-flex items-center gap-2">
                {tr("Refer a family")} <ArrowRight strokeWidth={1.75} aria-hidden="true" size={16} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
};
