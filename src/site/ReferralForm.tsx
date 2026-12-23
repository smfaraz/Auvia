import React from 'react';
import { PHONE, PHONE_TEL } from './facts';
import type { Lang } from './routes';
import { REVIEW_MODE } from '../lib/review';
import { Turnstile, turnstileEnabled, notifyLead } from './notify';
import { announceLeadSent, AuvieSpot } from '../components/auvie/Auvie';

// Referral form for pediatricians, evaluators, schools and therapists (/referrals). Asks only for contact details
// and the family's permission to be contacted: no diagnosis, records or medical details.
const T = {
  en: {
    title: 'Refer a family', sub: 'We contact the family, check their insurance and confirm with you, with the family’s consent. We respond to every referral within 24 hours on business days.',
    you: 'About you', fam: 'The family', req: 'required', opt: 'optional',
    rName: 'Your name', rOrg: 'Practice, school or organization', rPhone: 'Your phone', rEmail: 'Your email',
    pName: 'Parent or guardian name', pPhone: 'Parent or guardian phone', pEmail: 'Parent or guardian email',
    lang: 'Family’s preferred language', langs: ['English', 'Español'],
    consent: 'The family agreed that Auvia may contact them about ABA therapy.',
    note: 'Please do not include diagnosis details or records here. Our team will ask the family for what is needed.',
    send: 'Send referral', sending: 'Sending…',
    thanks: 'Thank you for the referral. Our team will contact the family and confirm with you within 24 hours on business days.',
    err: 'Please fill in the required fields and confirm the family agreed to be contacted.', fail: `Something went wrong. Please call ${PHONE}.`,
    robot: 'Please wait a moment while we check you are not a robot, then try again.',
  },
  es: {
    title: 'Refiera a una familia', sub: 'Contactamos a la familia, revisamos su seguro y le confirmamos, con el consentimiento de la familia. Respondemos cada referencia dentro de 24 horas en días hábiles.',
    you: 'Sus datos', fam: 'La familia', req: 'obligatorio', opt: 'opcional',
    rName: 'Su nombre', rOrg: 'Consultorio, escuela u organización', rPhone: 'Su teléfono', rEmail: 'Su correo electrónico',
    pName: 'Nombre del padre, madre o tutor', pPhone: 'Teléfono del padre, madre o tutor', pEmail: 'Correo del padre, madre o tutor',
    lang: 'Idioma preferido de la familia', langs: ['English', 'Español'],
    consent: 'La familia aceptó que Auvia se comunique con ellos sobre la terapia ABA.',
    note: 'No incluya detalles del diagnóstico ni reportes aquí. Nuestro equipo le pedirá a la familia lo necesario.',
    send: 'Enviar referencia', sending: 'Enviando…',
    thanks: 'Gracias por la referencia. Nuestro equipo contactará a la familia y le confirmará dentro de 24 horas en días hábiles.',
    err: 'Llene los campos obligatorios y confirme que la familia aceptó ser contactada.', fail: `Algo salió mal. Llame al ${PHONE}.`,
    robot: 'Espere un momento mientras verificamos que no es un robot e intente de nuevo.',
  },
} as const;

type F = { rName: string; rOrg: string; rPhone: string; rEmail: string; pName: string; pPhone: string; pEmail: string; familyLang: 'English' | 'Spanish'; consent: boolean; company: string };

export function ReferralForm({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [f, setF] = React.useState<F>({ rName: '', rOrg: '', rPhone: '', rEmail: '', pName: '', pPhone: '', pEmail: '', familyLang: lang === 'es' ? 'Spanish' : 'English', consent: false, company: '' });
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [error, setError] = React.useState('');
  const [captcha, setCaptcha] = React.useState('');
  const onCaptcha = React.useCallback((v: string) => setCaptcha(v), []);
  const done = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => { if (status === 'done') done.current?.focus(); }, [status]);
  const set = <K extends keyof F>(k: K, v: F[K]) => setF((p) => ({ ...p, [k]: v }));
  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (REVIEW_MODE) return;
    if (!f.rName.trim() || !f.rOrg.trim() || f.rPhone.replace(/\D/g, '').length < 10 || !emailOk(f.rEmail) || !f.pName.trim() || f.pPhone.replace(/\D/g, '').length < 10 || (f.pEmail && !emailOk(f.pEmail)) || !f.consent) { setError(t.err); return; }
    if (f.company) { setStatus('done'); return; }
    if (turnstileEnabled && !captcha) { setError(t.robot); return; }
    setError('');
    setStatus('sending');
    try {
      const [{ db }, { collection, addDoc, serverTimestamp }] = await Promise.all([import('../lib/firebase'), import('firebase/firestore')]);
      const parts = f.pName.trim().replace(/\s+/g, ' ').split(' ');
      await addDoc(collection(db, 'leads'), {
        firstName: (parts.shift() ?? '').slice(0, 100), lastName: (parts.join(' ') || '-').slice(0, 100),
        fullName: f.pName.trim().slice(0, 200), phone: f.pPhone.trim().slice(0, 20), email: f.pEmail.trim().slice(0, 200),
        preferredLanguage: f.familyLang, familyConsent: true,
        referrerName: f.rName.trim().slice(0, 200), referrerOrganization: f.rOrg.trim().slice(0, 200),
        referrerPhone: f.rPhone.trim().slice(0, 20), referrerEmail: f.rEmail.trim().slice(0, 200),
        formName: 'referral', pageLanguage: lang, pageUrl: `${window.location.origin}${window.location.pathname}`.slice(0, 300),
        status: 'new', createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
      });
      notifyLead({ formName: 'referral', language: lang, token: captcha });
      announceLeadSent();
      setStatus('done');
    } catch (err) {
      console.error('Referral failed', err);
      setStatus('failed');
    }
  };

  if (status === 'done') return <div className="form-card" id="referral-form"><AuvieSpot pose="point" size={140} className="auvie-spot--form" /><div className="form-thanks" ref={done} tabIndex={-1} role="status">{t.thanks}</div></div>;
  const input = (k: 'rName' | 'rOrg' | 'rPhone' | 'rEmail' | 'pName' | 'pPhone' | 'pEmail', req: boolean, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <label htmlFor={`ref-${k}`}>{t[k]} <span className="req">({req ? t.req : t.opt})</span></label>
      <input id={`ref-${k}`} value={f[k]} onChange={(e) => set(k, e.target.value)} required={req} {...props} />
    </div>
  );
  return (
    <form className="form-card" id="referral-form" onSubmit={submit} noValidate aria-labelledby="referral-title" lang={lang}>
      <AuvieSpot pose="point" size={140} className="auvie-spot--form" />
      <h2 id="referral-title">{t.title}</h2>
      <p style={{ marginTop: 6 }}>{t.sub}</p>
      <div className="form-grid">
        <h3 style={{ fontSize: '1.1rem' }}>{t.you}</h3>
        <div className="half">{input('rName', true, { autoComplete: 'name', maxLength: 200 })}{input('rOrg', true, { autoComplete: 'organization', maxLength: 200 })}</div>
        <div className="half">{input('rPhone', true, { type: 'tel', autoComplete: 'tel', inputMode: 'tel', maxLength: 20 })}{input('rEmail', true, { type: 'email', autoComplete: 'email', maxLength: 200 })}</div>
        <h3 style={{ fontSize: '1.1rem' }}>{t.fam}</h3>
        {input('pName', true, { autoComplete: 'off', maxLength: 200 })}
        <div className="half">{input('pPhone', true, { type: 'tel', autoComplete: 'off', inputMode: 'tel', maxLength: 20 })}{input('pEmail', false, { type: 'email', autoComplete: 'off', maxLength: 200 })}</div>
        <fieldset className="fieldset">
          <legend>{t.lang} <span className="req">({t.req})</span></legend>
          <div className="choices" role="radiogroup">
            {(['English', 'Spanish'] as const).map((v, i) => (
              <label className="choice" key={v}><input type="radio" name="familyLang" checked={f.familyLang === v} onChange={() => set('familyLang', v)} /><span>{t.langs[i]}</span></label>
            ))}
          </div>
        </fieldset>
        <label className="consent"><input type="checkbox" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} /><span>{t.consent} <span className="req">({t.req})</span></span></label>
        <p className="note">{t.note}</p>
        <div className="hp" aria-hidden="true"><label htmlFor="ref-company">Company</label><input id="ref-company" tabIndex={-1} autoComplete="off" value={f.company} onChange={(e) => set('company', e.target.value)} /></div>
        <Turnstile onToken={onCaptcha} lang={lang} />
        {error && <p className="form-error" role="alert">{error}</p>}
        {status === 'failed' && <p className="form-error" role="alert">{t.fail} <a href={`tel:${PHONE_TEL}`} className="prose-link">{PHONE}</a></p>}
        <button type="submit" className="btn btn-blue submit" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.send}</button>
      </div>
    </form>
  );
}
