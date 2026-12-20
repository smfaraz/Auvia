import React, { useState, useEffect, useId } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import {
  ArrowRight, Heart, Users, ChevronDown,
  ShieldCheck, Zap, FileText, Activity, HeartHandshake,
  Stethoscope, Search, CheckCircle2, MapPin, Phone
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { REVIEW_MODE } from '../lib/review';
import { DevelopmentalTimeline } from '../components/DevelopmentalTimeline';
import { SEO } from '../components/SEO';
import '../styles/home.css';

// Define the FAQItem component with proper prop types
const FAQItem = ({ faq, variants }: { key?: number; faq: { q: string; a: string }; variants: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = useId();

  return (
    <motion.div
      variants={variants}
      className={`home-faq group rounded-[32px] transition-all duration-500 border ${isOpen
        ? "bg-white border-brand-teal shadow-[0_20px_50px_rgba(77,150,137,0.1)]"
        : "bg-white/50 border-gray-100 hover:border-brand-teal/30 hover:bg-white shadow-sm"
        }`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-8 flex items-center justify-between text-left focus:outline-none"
      >
        <h3 className={`text-xl font-bold transition-colors duration-300 ${isOpen ? "text-brand-teal" : "text-brand-ink"
          }`}>
          {faq.q}
        </h3>
        <motion.div
          animate={{
            rotate: isOpen ? 180 : 0,
            backgroundColor: isOpen ? "#4D9689" : "#F3F4F6",
            color: isOpen ? "#FFFFFF" : "#4D9689"
          }}
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
        >
          <ChevronDown size={24} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            id={answerId}
            className="overflow-hidden"
          >
            <div className="px-8 pb-8 text-brand-sage text-lg leading-relaxed max-w-3xl">
              <div className="pt-4 border-t border-gray-50">
                {faq.a}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Hand-drawn marker stroke that draws itself under a key heading word.
const Marker = ({ children, className = '', tone = 'sun' }: { children: React.ReactNode; className?: string; tone?: 'sun' | 'coral' }) => {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`home-marker home-marker--${tone} ${className}`}
      initial={reduce ? false : { backgroundSize: '0% 0.42em' }}
      whileInView={{ backgroundSize: '100% 0.42em' }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.span>
  );
};

const insurers = ['Texas Medicaid', 'BCBS Medicaid', 'BCBS', 'Aetna', 'Curative'];

const homeFaqs = [
  { q: 'What ages do you serve?', a: 'In-clinic ABA from 18 months to 10 years and in-home ABA from 18 months to 16 years. Social skills practice with peers is part of our in-clinic sessions.' },
  { q: 'Do you accept Medicaid?', a: 'Yes. We accept Texas Medicaid and BCBS Medicaid, as well as BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process.' },
  { q: 'Does my child need a diagnosis first?', a: 'Most insurance plans require an autism diagnosis before ABA starts. If your child does not have one, we can share diagnosis resources near Irving.' },
  { q: 'Is there a waitlist?', a: 'Not right now. Once we check your benefits and your insurance approves your child’s plan, therapy can begin.' },
  { q: 'How do I get started?', a: 'Call (945) 758-1087 or fill out the form. Our team reaches out within 24 hours on business days, checks your insurance and sets up a tour.' },
];

export const Home = () => {
  const navigate = useNavigate();
  const [activeWord, setActiveWord] = useState(0);
  const reduceMotion = useReducedMotion();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterError, setNewsletterError] = useState(false);

  // Form state for the interest form
  const [interestForm, setInterestForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    childDob: '', childName: '', zip: '', insuranceProvider: '', center: '', consent: false
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState(false);

  const transitionSettings = {
    duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
  };

  const words = ["learn", "smile", "achieve", "grow", "thrive"];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => {
      clearInterval(timer);
    };
  }, [words.length, reduceMotion]);

  const goToInterestForm = () => {
    document.getElementById('interest-form')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || REVIEW_MODE || newsletterSubmitting) return;
    setNewsletterSubmitting(true);
    setNewsletterError(false);
    try {
      const [{ db }, { collection, addDoc, serverTimestamp }] = await Promise.all([
        import('../lib/firebase'),
        import('firebase/firestore')
      ]);
      await addDoc(collection(db, 'leads'), {
        firstName: '', lastName: '', phone: '', email,
        status: 'new',
        source: 'home_newsletter',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
    } catch (error) {
      console.error('Error saving newsletter signup:', error);
      setNewsletterError(true);
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  const handleInterestFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (REVIEW_MODE || formSubmitting) return;
    setFormSubmitting(true);
    setFormError(false);
    try {
      const [{ db }, { collection, addDoc, serverTimestamp }] = await Promise.all([
        import('../lib/firebase'),
        import('firebase/firestore')
      ]);
      await addDoc(collection(db, 'leads'), {
        ...interestForm,
        smsConsent: Boolean(interestForm.consent),
        status: 'new',
        source: 'home_interest_form',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setFormSubmitted(true);
      setInterestForm({
        firstName: '', lastName: '', email: '', phone: '',
        childDob: '', childName: '', zip: '', insuranceProvider: '', center: '', consent: false
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormError(true);
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleInterestChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setInterestForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
  };

  const tileHover = (tilt: number) => ({ y: -6, rotate: tilt, transition: { type: 'spring' as const, stiffness: 320, damping: 18 } });

  const [faqs, setFaqs] = useState<any[]>([]);

  useEffect(() => {
    if (REVIEW_MODE) return;
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    const loadFAQs = async () => {
      const [{ db }, { collection, query, onSnapshot, orderBy }] = await Promise.all([
        import('../lib/firebase'),
        import('firebase/firestore')
      ]);
      if (cancelled) return;
      const q = query(collection(db, 'faqs'), orderBy('order', 'asc'));
      unsubscribe = onSnapshot(q, (snapshot) => {
        if (cancelled) return;
        const faqsData = snapshot.docs.map(doc => ({
          id: doc.id,
          q: doc.data().question,
          a: doc.data().answer
        }));
        setFaqs(faqsData);
      });
    };

    void loadFAQs().catch(error => {
      if (!cancelled) console.error('Error loading FAQs:', error);
    });
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="home-page bg-[#FCFAF7] selection:bg-brand-teal/20 text-brand-ink font-sans">
      <SEO 
        title="ABA Therapy in Irving, TX | Auvia Behavior Centers"
        description="ABA therapy for children with autism in Las Colinas, Irving. Medicaid welcome, BCBA parent coaching, in-clinic and in-home care. Call (945) 758-1087."
        keywords="ABA therapy, autism treatment, autism diagnosis, BCBA, autism centers, early intervention, Auvia"
        canonicalUrl="https://auviatherapy.com/"
      />
      <section className="home-hero">
        <div className="home-hero__inner">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transitionSettings}
            className="home-hero__copy"
          >
            <h1 className="font-kids font-semibold tracking-tight text-brand-ink">
              ABA therapy in Irving that starts with <span className="text-brand-teal">one simple call</span>
            </h1>

            <p className="home-hero__lead">
              Auvia Behavior Centers is an ABA therapy center in Las Colinas, Irving for children with autism from 18 months to 16 years. Our BCBAs and therapists build a plan around your child’s strengths, and we coach you along the way so progress continues at home. Medicaid welcome. No waitlist right now. Se habla español.
            </p>
            <div className="home-hero__actions">
              <button type="button" onClick={goToInterestForm} className="btn-friendly-primary">
                Start here <ArrowRight size={18} />
              </button>
              <Link to="/locations/irving-tx" className="btn-friendly-outline">
                <MapPin size={18} /> Book a tour
              </Link>
            </div>
            <a href="tel:+19457581087" className="home-hero__call">
              <Phone size={16} /> Call (945) 758-1087
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transitionSettings, delay: 0.12 }}
            className="home-hero__media"
          >
            <picture>
              <source srcSet="/images/hero-main.webp" type="image/webp" />
              <img
                src="/images/hero-main.webp"
                alt="Auvia Behavior Centers in Las Colinas, Irving"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                width={500}
                height={650}
              />
            </picture>
            <div className="home-hero__badge">
              <span><Zap size={18} fill="currentColor" /></span>
              No waitlist right now
            </div>
          </motion.div>
        </div>
      </section>
      {/* Insurance Trust Bar */}
      <section className="home-insurance py-16 bg-[#FCFAF7] border-y border-brand-teal/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-label-custom text-brand-sage uppercase tracking-[0.3em] mb-10">Medicaid and BCBS Medicaid welcome</p>
        </div>
        <div className="home-marquee">
          <ul className="home-marquee__track">
            {[0, 1, 2, 3, 4, 5].map(copy => insurers.map((p, i) => (
              <li key={`${copy}-${p}`} aria-hidden={copy > 0 || undefined} className={`home-chip home-chip--${i % 5} font-kids`}>
                <ShieldCheck size={18} aria-hidden="true" /> {p}
              </li>
            )))}
          </ul>
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="home-insurance__all"
          >
            <Link to="/insurance">
              <span className="text-brand-teal font-bold text-body-normal-normal hover:underline">+ See all plans we accept</span>
            </Link>
          </motion.div>
          <p className="text-center text-xs text-brand-sage/70 font-medium mt-4 max-w-2xl mx-auto">
            No waitlist right now · Se habla español · 3100 Premier Dr, Suite 208, Irving
          </p>
        </div>
      </section>
      {/* Why families choose Auvia */}
      <section className="home-benefits py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-section font-kids font-bold text-brand-ink mb-6">Why Irving families choose <Marker className="text-brand-teal">Auvia</Marker></h2>
            <p className="text-body-normal-normal-main text-brand-sage max-w-3xl mx-auto">
              Medicaid welcome. No waitlist right now. Se habla español.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="home-bento grid gap-8"
          >
            {/* Featured card */}
            <motion.div
              variants={itemVariants}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={tileHover(-0.6)}
              className="home-tile home-tile--feature p-8 rounded-[40px] glass-panel card-friendly relative z-10"
            >
              <div className="w-14 h-14 bg-brand-mint/60 rounded-2xl flex items-center justify-center text-brand-teal mb-6 shadow-sm">
                <Zap size={28} fill="currentColor" />
              </div>
              <h3 className="text-small-heading font-kids font-bold mb-4">A calm, welcoming center in Las Colinas</h3>
              <p className="text-brand-sage mb-6 font-medium text-body-normal-normal-sm">
                Close to SH-114, open Monday to Friday, 8 AM to 4:30 PM.
              </p>
              <button
                onClick={() => navigate('/locations/irving-tx')}
                className="bg-brand-teal text-white w-full py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-teal-light transition-colors text-body-normal-normal-sm shadow-md"
              >
                Book a tour of the Irving center <ArrowRight size={18} />
              </button>
              <span className="home-tile__photo" aria-hidden="true">
                <img src="/images/kids-hero.webp" alt="" loading="lazy" decoding="async" />
              </span>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={tileHover(1)} className="home-tile home-tile--sun p-8 rounded-[40px] glass-panel card-friendly">
              <div className="w-14 h-14 bg-brand-peach/60 rounded-2xl flex items-center justify-center text-brand-teal mb-6 shadow-sm">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-small-heading font-kids font-bold mb-4">Parents are part of the team</h3>
              <p className="text-brand-sage mb-6 text-body-normal-normal-sm">BCBA parent coaching in every plan, so you have strategies for real life at home.</p>
              <button onClick={() => navigate('/services')} className="text-brand-teal font-bold flex items-center gap-2 hover:underline text-body-normal-normal-sm">Parent coaching <ArrowRight size={18} /></button>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={tileHover(-1)} className="home-tile home-tile--grape p-8 rounded-[40px] glass-panel card-friendly">
              <div className="w-14 h-14 bg-brand-lavender/60 rounded-2xl flex items-center justify-center text-brand-teal mb-6 shadow-sm">
                <FileText size={28} />
              </div>
              <h3 className="text-small-heading font-kids font-bold mb-4">Medicaid families welcome</h3>
              <p className="text-brand-sage mb-6 text-body-normal-normal-sm">We accept Texas Medicaid and BCBS Medicaid, plus major commercial plans.</p>
              <button onClick={() => navigate('/insurance')} className="text-brand-teal font-bold flex items-center gap-2 hover:underline text-body-normal-normal-sm">See plans we accept <ArrowRight size={18} /></button>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={tileHover(1)} className="home-tile home-tile--leaf p-8 rounded-[40px] glass-panel card-friendly">
              <div className="w-14 h-14 bg-brand-mint/60 rounded-2xl flex items-center justify-center text-brand-teal mb-6 shadow-sm">
                <Activity size={28} />
              </div>
              <h3 className="text-small-heading font-kids font-bold mb-4">Your child’s other therapists are welcome</h3>
              <p className="text-brand-sage text-body-normal-normal-sm">Already seeing a speech or occupational therapist? They can hold their sessions at our center, so your child’s care stays in one familiar place.</p>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={tileHover(-1)} className="home-tile home-tile--sky p-8 rounded-[40px] glass-panel card-friendly">
              <div className="w-14 h-14 bg-brand-peach/60 rounded-2xl flex items-center justify-center text-brand-teal mb-6 shadow-sm">
                <Users size={28} />
              </div>
              <h3 className="text-small-heading font-kids font-bold mb-4">Care for older kids too</h3>
              <p className="text-brand-sage text-body-normal-normal-sm">In-home therapy up to age 16.</p>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={tileHover(0.4)} className="home-tile home-tile--banner p-8 rounded-[40px] glass-panel card-friendly">
              <div className="w-14 h-14 bg-brand-lavender/60 rounded-2xl flex items-center justify-center text-brand-teal mb-6 shadow-sm">
                <HeartHandshake size={28} />
              </div>
              <h3 className="text-small-heading font-kids font-bold mb-4">Se habla español</h3>
              <p className="text-brand-sage text-body-normal-normal-sm">Call or fill out a short form, in English or Spanish.</p>
            </motion.div>
          </motion.div>

          {/* Mobile swipe indicator */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-4 text-xs font-bold text-brand-teal uppercase tracking-wider">
            <span>Swipe cards</span>
            <ArrowRight size={14} className="animate-pulse" />
          </div>
        </div>
      </section>

      {/* Diagnostic Next Steps Section */}
      <section className="home-next-steps py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-section font-kids font-bold text-brand-ink mb-6">Starting is <Marker tone="coral" className="text-brand-sage italic">simpler than you think</Marker></h2>
            <p className="text-body-normal-normal-main font-medium text-brand-sage">Call (945) 758-1087 or fill out the form. Our team reaches out within 24 hours on business days.</p>
          </motion.div>

          <svg className="home-fork" viewBox="0 0 600 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M300 2 C300 40 110 14 96 62" vectorEffect="non-scaling-stroke" />
            <path d="M300 2 C300 40 490 14 504 62" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={tileHover(-0.5)}
              className="home-step home-step--sun p-12 rounded-[60px] bg-[#FCFAF7] border border-brand-teal/10 flex flex-col h-full"
            >
              <div className="home-bubble inline-flex items-center gap-3 text-brand-teal font-bold mb-8 text-small-heading">
                <Search size={24} /> No diagnosis yet? Start here too.
              </div>

              <div className="flex-1 space-y-10">
                <div>
                  <h4 className="font-bold text-brand-ink mb-4 flex items-center gap-2 text-small-heading"><Stethoscope className="text-brand-teal" /> Diagnosis resources near Irving</h4>
                  <p className="text-brand-sage text-body-normal-normal-main">
                    If your child does not have one, we will share diagnosis resources near Irving, including options that accept Medicaid, and help you know what to ask.
                  </p>
                </div>

                <div className="p-8 bg-brand-peach/5 rounded-3xl border-2 border-dashed border-brand-peach/20">
                  <p className="text-brand-sage font-medium italic text-body-normal-normal">
                    Most insurance plans need an autism diagnosis before ABA therapy.
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate('/what-is-autism')}
                className="w-full py-5 bg-white border-2 border-brand-teal text-brand-teal rounded-3xl font-kids font-bold text-small-heading hover:bg-brand-teal hover:text-white transition-all"
              >
                Getting an autism diagnosis
              </button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={tileHover(0.5)}
              className="home-step home-step--teal p-12 rounded-[60px] bg-brand-teal text-white flex flex-col h-full shadow-2xl"
            >
              <div className="home-bubble inline-flex items-center gap-3 font-bold mb-8 text-small-heading">
                <Heart size={24} fill="white" /> My child has an autism diagnosis.
              </div>

              <div className="flex-1 space-y-8">
                <ol className="text-white/90 text-body-normal-normal-main space-y-3 list-decimal pl-5">
                  <li><strong>Tell us about your child.</strong> Call or fill out a short form, in English or Spanish.</li>
                  <li><strong>We check your insurance.</strong> We contact your plan, explain your benefits and request authorization for you.</li>
                  <li><strong>Meet us.</strong> Tour the center and meet a BCBA, who completes your child’s assessment.</li>
                  <li><strong>Begin care.</strong> Your child starts therapy once your plan approves it.</li>
                </ol>
              </div>

              <button
                onClick={goToInterestForm}
                className="w-full py-6 bg-white text-brand-teal rounded-3xl font-kids font-bold text-small-heading hover:bg-brand-peach hover:text-white hover:scale-[1.02] active:scale-95 transition-all shadow-lg mt-10"
              >
                Start here
              </button>
              <span className="home-shape home-shape--flower home-step__flower" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interest Form Section */}
      <section
        id="interest-form"
        className="home-interest py-12 md:py-20 bg-brand-lavender/30"
      >
        <span className="home-shape home-shape--flower home-interest__flower" aria-hidden="true" />
        <span className="home-shape home-shape--heart home-interest__heart" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="home-interest__intro"
            >
              <h2 className="text-section font-kids font-bold text-brand-ink mb-4 tracking-tight">
                Ready <Marker>when you are</Marker>.
              </h2>
              <p className="text-body-normal-normal-main text-brand-sage font-medium">
                Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days.
              </p>

              <ol className="home-interest__steps">
                <li><span>1</span>Tell us about your child. Call or fill out a short form, in English or Spanish.</li>
                <li><span>2</span>We check your insurance. We contact your plan, explain your benefits and request authorization for you.</li>
                <li><span>3</span>Meet us. Tour the center and meet a BCBA, who completes your child’s assessment.</li>
                <li><span>4</span>Begin care. Your child starts therapy once your plan approves it.</li>
              </ol>

              <div className="home-interest__meta">
                <a href="tel:+19457581087"><Phone size={18} /> (945) 758-1087</a>
                <Link to="/privacy"><ShieldCheck size={18} /> Your Privacy Matters</Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 sm:p-10 rounded-[32px] sm:rounded-[48px] shadow-2xl border border-brand-teal/5"
            >
              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 bg-brand-mint text-brand-teal rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-section font-kids font-bold text-brand-ink mb-4">Thank you!</h3>
                    <p className="text-brand-sage font-medium text-body-normal-normal mb-8">Thank you for your interest in Auvia; our team will reach out to you within 24 hours during business days.</p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="btn-friendly-outline"
                    >
                      Submit Another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 md:space-y-5" onSubmit={handleInterestFormSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="home-firstName" className="text-label-custom text-brand-ink ml-1">Parent/Guardian First Name<span className="text-red-500">*</span></label>
                        <input type="text" autoComplete="given-name" id="home-firstName" name="firstName" value={interestForm.firstName} onChange={handleInterestChange} required className="glass-input w-full p-4 rounded-2xl outline-none text-body-normal-normal" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="home-lastName" className="text-label-custom text-brand-ink ml-1">Parent/Guardian Last Name<span className="text-red-500">*</span></label>
                        <input type="text" autoComplete="family-name" id="home-lastName" name="lastName" value={interestForm.lastName} onChange={handleInterestChange} required className="glass-input w-full p-4 rounded-2xl outline-none text-body-normal-normal" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="home-email" className="text-label-custom text-brand-ink ml-1">Email<span className="text-red-500">*</span></label>
                        <input type="email" autoComplete="email" id="home-email" name="email" value={interestForm.email} onChange={handleInterestChange} required className="glass-input w-full p-4 rounded-2xl outline-none text-body-normal-normal" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="home-phone" className="text-label-custom text-brand-ink ml-1">Phone number<span className="text-red-500">*</span></label>
                        <input type="tel" autoComplete="tel" id="home-phone" name="phone" maxLength={20} value={interestForm.phone} onChange={handleInterestChange} required className="glass-input w-full p-4 rounded-2xl outline-none text-body-normal-normal" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="home-insuranceProvider" className="text-label-custom text-brand-ink ml-1">Current Insurance Provider<span className="text-red-500">*</span></label>
                        <select id="home-insuranceProvider" name="insuranceProvider" value={interestForm.insuranceProvider} onChange={handleInterestChange} required className="glass-input w-full p-4 rounded-2xl outline-none appearance-none cursor-pointer text-body-normal-normal">
                          <option value="">Please Select</option>
                          <option value="TEXAS MEDICAID">Texas Medicaid</option>
                          <option value="BCBS MEDICAID">BCBS Medicaid</option>
                          <option value="BCBS">BCBS</option>
                          <option value="AETNA">Aetna</option>
                          <option value="CURATIVE">Curative</option>
                          <option value="CIGNA">Cigna (in process)</option>
                          <option value="WELLPOINT">Wellpoint (in process)</option>
                          <option value="TRICARE">TRICARE (in process)</option>
                          <option value="OTHER">Other</option>
                          <option value="NOT SURE">Not sure</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="home-zip" className="text-label-custom text-brand-ink ml-1">Zip code<span className="text-red-500">*</span></label>
                        <input type="text" autoComplete="postal-code" inputMode="numeric" id="home-zip" name="zip" value={interestForm.zip} onChange={handleInterestChange} required placeholder="ex: 73301" className="glass-input w-full p-4 rounded-2xl outline-none text-body-normal-normal" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="home-center" className="text-label-custom text-brand-ink ml-1">Find Nearby Centers<span className="text-red-500">*</span></label>
                      <select id="home-center" name="center" value={interestForm.center} onChange={handleInterestChange} required className="glass-input w-full p-4 rounded-2xl outline-none appearance-none cursor-pointer text-body-normal-normal">
                        <option value="">Please Select</option>
                        <option value="irving">Irving, TX (Open)</option>
                      </select>
                    </div>

                    <div className="flex gap-4 items-start bg-brand-mint/5 p-4 rounded-2xl border border-brand-teal/10">
                      <input
                        type="checkbox"
                        id="home-consent"
                        name="consent"
                        checked={interestForm.consent}
                        onChange={handleInterestChange}
                        className="mt-1.5 accent-brand-teal h-5 w-5 shrink-0 cursor-pointer"
                      />
                      <label htmlFor="home-consent" className="text-small text-brand-sage leading-relaxed cursor-pointer">
                        By checking the box, and submitting this form, you consent to receive text messages (SMS) regarding, but not limited to answering your questions, providing follow-up, and general communication from Auvia Behavior Centers. Consent is not a condition of receiving services. Message frequency may vary. Message and data rates may apply. You can reply STOP to opt out of further messaging, reply HELP for assistance, or call (945) 758-1087. Please see our <Link to="/privacy" className="text-brand-teal underline">Privacy Policy</Link> for details.
                      </label>
                    </div>

                    {formError && (
                      <p role="alert" className="form-error">
                        We couldn't send your form. Your answers are still here. Try again, or call (945) 758-1087.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className={`w-full py-5 bg-brand-teal text-white rounded-2xl font-kids font-bold text-small-heading hover:bg-[#3d7a6f] transition-all transform active:scale-95 shadow-xl ${formSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {formSubmitting ? 'Submitting...' : 'Submit Interest Form'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Developmental Timeline */}
      <section className="home-development pt-8 pb-16 md:pt-12 md:pb-20 bg-white">
        <span className="home-shape home-shape--flower home-development__flower" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-section font-kids font-bold mb-8 sm:mb-12 tracking-tight">Celebrate Your <Marker tone="coral" className="text-brand-teal italic">Big Moments.</Marker></h2>
          <DevelopmentalTimeline />
        </div>
      </section>


      {/* Evidence-based ABA Section */}
      <section className="home-evidence py-16 bg-[#FCFAF7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="text-section font-kids font-bold text-brand-ink mb-8">
                Care that fits your child <br /> and <Marker className="text-brand-teal">your family</Marker>
              </h2>
              <div className="space-y-6 text-body-normal-normal-main text-brand-sage">
                <p>
                  <strong className="text-brand-ink">In-clinic ABA (18 months to 10 years):</strong> one-on-one play-based therapy in our Las Colinas center.
                </p>
                <p>
                  <strong className="text-brand-ink">In-home ABA (18 months to 16 years):</strong> therapy in your home, built into real routines like meals and bedtime.
                </p>
                <p>
                  <strong className="text-brand-ink">Daily living skills:</strong> potty training, dressing, hygiene and bedtime routines.
                </p>
                <p>
                  <strong className="text-brand-ink">Parent coaching:</strong> a BCBA coaches you as part of every plan, on a schedule set at the assessment.
                </p>
              </div>
              <Link to="/services" className="mt-10 group flex items-center gap-3 text-brand-teal font-kids font-bold text-h3">
                Explore our ABA programs
                <span className="w-12 h-12 rounded-full border-2 border-brand-teal flex items-center justify-center group-hover:bg-brand-teal group-hover:text-white transition-all">
                  <ArrowRight />
                </span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="relative"
            >
              <div className="home-collage">
                <span className="home-collage__tile home-collage__tile--sky" aria-hidden="true" />
                <img src="/images/kids-team.webp" alt="ABA therapy session with a child and therapist" loading="lazy" decoding="async" />
                <span className="home-collage__tile home-collage__tile--sun" aria-hidden="true" />
                <img src="/images/kids-diagnosis.webp" alt="" loading="lazy" decoding="async" />
                <span className="home-collage__tile home-collage__tile--coral" aria-hidden="true" />
                <img src="/images/autism-therapy.webp" alt="" loading="lazy" decoding="async" />
              </div>
              <div className="home-image-caption absolute -bottom-10 -left-10 bg-brand-peach p-8 rounded-[40px] text-white shadow-xl max-w-xs rotate-3">
                <p className="font-kids font-bold text-body-normal-normal-main italic">Say “Ooo” to new discoveries!</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="home-faq-section py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-16"
          >
            <div>
              <h2 className="text-section font-kids font-bold text-brand-ink mb-4">Questions parents ask us</h2>
              <Link to="/parent-help-center" className="text-brand-teal font-bold flex items-center gap-2 hover:underline text-body-normal-normal-main">
                See all questions <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {homeFaqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} variants={itemVariants} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="home-newsletter py-8 md:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-ink rounded-[40px] md:rounded-[60px] p-8 sm:p-12 lg:p-20 relative overflow-hidden text-white"
          >
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-teal/20 rounded-full blur-3xl" />
            <span className="home-shape home-shape--flower home-newsletter__flower" aria-hidden="true" />
            <span className="home-shape home-shape--heart home-newsletter__heart" aria-hidden="true" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
              <div className="max-w-xl text-center lg:text-left">
                <h2 className="text-section font-kids font-bold mb-6">Auvia Parent Newsletter</h2>
                <p className="text-body-normal-normal-main text-white/70">
                  Join our community of families and receive expert tips, evidence-based developmental strategies, and inspiring family stories delivered straight to your inbox.
                </p>
              </div>

              <div className="w-full lg:w-auto">
                <AnimatePresence mode="wait">
                  {newsletterSubmitted ? (
                    <motion.div
                      key="nl-success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="home-newsletter-success bg-white/10 p-8 rounded-[32px] border border-white/20 text-center min-w-full sm:min-w-[400px] lg:min-w-[450px]"
                    >
                      <CheckCircle2 size={48} className="mx-auto mb-4 text-brand-mint" />
                      <p className="font-kids font-bold text-small-heading">You're on the list.</p>
                      <p className="text-white/60 text-body-normal-normal mt-2">We saved your email for the Auvia Parent Newsletter.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="nl-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleNewsletterSubmit}
                      className="home-newsletter-form bg-white/5 p-2 rounded-[32px] backdrop-blur-sm border border-white/10 flex flex-col sm:flex-row gap-3 min-w-full sm:min-w-[400px] lg:min-w-[450px]"
                    >
                      <input
                        type="email"
                        aria-label="Email address for the parent newsletter"
                        autoComplete="email"
                        placeholder="Enter your email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        required
                        className="flex-1 bg-transparent px-6 py-4 outline-none text-body-normal-normal-main font-medium placeholder:text-white/30"
                      />
                      <button type="submit" disabled={newsletterSubmitting} className="bg-brand-teal hover:bg-[#3d7a6f] text-white px-8 sm:px-10 py-4 rounded-[24px] font-kids font-bold text-small-heading sm:text-h3 transition-all whitespace-nowrap shadow-lg active:scale-95">
                        {newsletterSubmitting ? 'Joining...' : 'Join Parent Newsletter'}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
                {newsletterError && (
                  <p role="alert" className="form-error form-error--dark">
                    We couldn't save your email. It is still in the box. Try again.
                  </p>
                )}
                <p className="text-small text-white/40 mt-4 text-center lg:text-left px-4">
                  By subscribing, you agree to our Privacy Policy and consent to receive marketing updates.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
    </MotionConfig>
  );
};
