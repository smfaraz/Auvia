import '../styles/pages.css';
import { LeadForm } from '../site/LeadForm';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { Phone, Mail, MapPin, ArrowRight, Smile, CheckCircle2, Stethoscope } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Seo } from '../site/ui';

export const Contact = () => {
  const location = useLocation();
  const inquiry = location.state as { preferredCenter?: string; intent?: string } | null;
  const initialMessage = inquiry?.preferredCenter
    ? `${inquiry.intent === 'tour' ? 'Tour inquiry' : 'Inquiry'} for ${inquiry.preferredCenter}`
    : '';
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    insuranceProvider: '',
    message: initialMessage,
    consent: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9\-() ]+$/.test(formData.phone)) {
      newErrors.phone = 'Only numbers, hyphens, and parentheses are allowed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(false);
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        smsConsent: Boolean(formData.consent),
        status: 'new',
        source: 'contact_page',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setIsSuccess(true);
      setFormData({ firstName: '', lastName: '', email: '', phone: '', insuranceProvider: '', message: '', consent: false });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as any;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="inner-public-page public-page ic-page pt-20 lg:pt-24 bg-brand-cream overflow-x-hidden min-h-screen">
      <Seo path="/contact" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="blob-bg w-[500px] h-[500px] bg-brand-sky top-[-10%] right-[-10%]" />

        <div className="ic-hero-grid">
        <div className="route-title-block max-w-4xl mb-12 lg:mb-20 relative z-10">
          <span className="text-brand-teal text-sm font-bold uppercase tracking-widest mb-6 block font-kids">Connect with Us</span>
          <h1 className="text-display font-kids font-bold text-brand-ink mb-10 leading-tight">
            Contact Auvia <br />
            <span className="text-brand-teal italic">Behavior Centers in Irving.</span>
          </h1>
          <p className="text-xl text-brand-sage font-medium leading-relaxed max-w-2xl">
            Call (945) 758-1087 or send the form. Our team will reach out within 24 hours on business days. Prefer Spanish? Se habla español.
          </p>
        </div>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.92, rotate: 4 }}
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
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="vform-card relative"
          >
            <p className="text-brand-sage font-medium mb-4">Prefer Spanish? Choose Español on the form.</p>
            <LeadForm lang="en" id="start-form" bare />
          </motion.div>

          {/* Contact Info */}
          <div className="ic-contact-info space-y-8">
            <div>
              <h2 className="text-section font-kids font-bold text-brand-ink mb-6">Get in Touch</h2>
              <div className="space-y-4">
                <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0 }} className="ic-touch-card flex items-start gap-4 sm:gap-5">
                  <div className="ic-chip w-14 h-14 rounded-2xl bg-brand-mint text-brand-teal flex items-center justify-center shrink-0 shadow-sm">
                    <Phone strokeWidth={1.75} aria-hidden="true" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-kids font-bold text-brand-ink mb-2">Call Us</h4>
                    <p className="text-brand-sage text-sm mb-3 font-medium">Center hours: Monday to Friday, 8 AM to 4:30 PM; closed Saturday and Sunday. In-home sessions: 8 AM to 8 PM, every day.</p>
                    <a href="tel:9457581087" className="text-brand-teal font-bold text-lg hover:text-brand-ink transition-colors font-kids">(945) 758-1087</a>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.08 }} className="ic-touch-card flex items-start gap-4 sm:gap-5">
                  <div className="ic-chip w-14 h-14 rounded-2xl bg-brand-peach text-brand-teal flex items-center justify-center shrink-0 shadow-sm">
                    <Mail strokeWidth={1.75} aria-hidden="true" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-kids font-bold text-brand-ink mb-2">Email Us</h4>
                    <p className="text-brand-sage text-sm mb-3 font-medium">We reply within 24 hours on business days.</p>
                    <a href="mailto:admin@auviatherapy.com" className="text-brand-teal font-bold text-lg hover:text-brand-ink transition-colors font-kids">admin@auviatherapy.com</a>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.16 }} className="ic-touch-card flex items-start gap-4 sm:gap-5">
                  <div className="ic-chip w-14 h-14 rounded-2xl bg-brand-lavender text-brand-teal flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin strokeWidth={1.75} aria-hidden="true" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-kids font-bold text-brand-ink mb-2">Visit Us</h4>
                    <p className="text-brand-sage text-sm mb-3 font-medium">Our center is in Las Colinas; look for Suite 208 on the door.</p>
                    <p className="text-brand-ink font-bold text-sm font-kids">3100 Premier Dr, Suite 208, Irving, TX 75063</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="ic-referral">
              <div aria-hidden="true" className="ic-referral__badge"><Stethoscope strokeWidth={1.75} size={30} /></div>
              <h3 className="text-2xl font-kids font-bold text-brand-ink mb-4">Refer a family to Auvia</h3>
              <p className="text-brand-sage leading-relaxed mb-8 font-medium">
                For pediatricians, evaluators, schools and therapists near Irving. Send a referral and we contact the family, check their insurance, and keep you updated with their consent. Our team responds to every referral within 24 hours on business days.
              </p>
              <a href="mailto:admin@auviatherapy.com?subject=Patient%20Referral" className="ic-referral__link font-bold text-sm font-kids inline-flex items-center gap-2">
                Refer a family <ArrowRight strokeWidth={1.75} aria-hidden="true" size={16} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
};
