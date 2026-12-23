import { Link } from 'react-router-dom';
import { CheckCircle2, Clock3, FileText, CreditCard, School } from 'lucide-react';
import { Seo, Hero, Section, Band, CallLink, PlansAccepted, Mascot, Crumbs } from '../ui';
import { LeadForm } from '../LeadForm';
import { AuvieSpot } from '../../components/auvie/Auvie';
import { CenterMap } from './Map';
import { ADDRESS, EMAIL, PHONE, PHONE_TEL } from '../facts';

export function GetStarted() {
  const path = '/get-started';
  return (
    <>
      <Seo path={path} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Crumbs path={path} />
            <h1>How to start ABA therapy at Auvia</h1>
            <p className="hero-lead">Four steps, and we guide you through each one.</p>
            <ul className="chips" style={{ marginTop: 18 }}>
              <li className="chip chip-yellow">No waitlist right now</li>
              <li className="chip chip-pink">Se habla español</li>
              <li className="chip chip-green hide-sm">Medicaid welcome</li>
            </ul>
            <div className="btn-row hide-sm" style={{ marginTop: 22 }}><CallLink where="get-started-hero" /></div>
          </div>
          <LeadForm lang="en" />
        </div>
      </section>
      <Section title="Four simple steps" id="steps">
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, marginBottom: 12 }}><AuvieSpot pose="clipboard" size={200} /></div>
        <ol className="steps steps-row">
          <li><h3>Reach out.</h3><p>Call <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a> or fill out the form. Tell us about your child and your questions.</p></li>
          <li><h3>Benefits check.</h3><p>We confirm your coverage and explain your costs.</p></li>
          <li><h3>Tour and assessment.</h3><p>Visit the center and meet a BCBA, who assesses your child’s skills and talks with you about your goals.</p></li>
          <li><h3>Your child’s plan.</h3><p>The BCBA writes a plan, we submit it to your insurance, and therapy starts once it is approved.</p></li>
        </ol>
      </Section>
      <div className="wrap"><div className="grid-2">
        <div className="card">
          <h2 style={{ fontSize: '1.5rem' }}>What to have ready</h2>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 14, display: 'grid', gap: 12 }}>
            <li style={{ display: 'flex', gap: 12 }}><FileText aria-hidden="true" style={{ flex: 'none' }} />Your child’s autism diagnosis report (or the date of an upcoming evaluation)</li>
            <li style={{ display: 'flex', gap: 12 }}><CreditCard aria-hidden="true" style={{ flex: 'none' }} />Your insurance card</li>
            <li style={{ display: 'flex', gap: 12 }}><School aria-hidden="true" style={{ flex: 'none' }} />Any school reports, IEP or therapy notes (helpful, not required)</li>
          </ul>
        </div>
        <div className="card card-green">
          <h2 style={{ fontSize: '1.5rem' }}>When we reply</h2>
          <p style={{ marginTop: 14, display: 'flex', gap: 12 }}><Clock3 aria-hidden="true" style={{ flex: 'none' }} />Our team reaches out within 24 hours on business days. There is no waitlist right now, so your child can start once your insurance approves the plan.</p>
        </div>
      </div></div>
      <section className="section-tight" style={{ paddingTop: 18 }}><div className="wrap">
        <Link to="/autism-diagnosis" className="card card-pink" style={{ display: 'block', textDecoration: 'none' }}>
          <h2 style={{ fontSize: '1.5rem' }}>No diagnosis yet? Start here too. <span aria-hidden="true">→</span></h2>
          <p style={{ marginTop: 8 }}>Most insurance plans need an autism diagnosis before ABA therapy. If your child does not have one, we will share diagnosis resources near Irving, including options that accept Medicaid, and help you know what to ask. Read <span style={{ textDecoration: 'underline' }}>getting an autism diagnosis</span>.</p>
        </Link>
      </div></section>
      <section className="section-tight"><div className="wrap"><PlansAccepted /></div></section>
      <Band title="Questions first?" tour />
    </>
  );
}

export function Contact() {
  const path = '/contact';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Contact Auvia Behavior Centers in Irving" aside={<LeadForm lang="en" />}>
        <div className="card">
          <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
            <li><strong>Phone:</strong> <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a> (tap to call)</li>
            <li><strong>Email:</strong> <a className="prose-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><strong>Address:</strong> {ADDRESS}</li>
            <li><strong>Center hours:</strong> Monday to Friday, 8 AM to 4:30 PM; closed Saturday and Sunday</li>
            <li><strong>In-home sessions:</strong> 8 AM to 8 PM, every day</li>
          </ul>
        </div>
        <div className="card card-pink" style={{ marginTop: 16 }}><p style={{ display: 'flex', gap: 10 }}><CheckCircle2 aria-hidden="true" style={{ flex: 'none' }} />Prefer Spanish? Choose Español on the form.</p></div>
        <p style={{ marginTop: 16 }}>Our team will reach out within 24 hours on business days.</p>
        <div style={{ marginTop: 18 }}><CenterMap /></div>
      </Hero>
    </>
  );
}
