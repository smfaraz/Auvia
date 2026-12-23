import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PHONE, PHONE_TEL } from './facts';
import type { Lang } from './routes';
import { trackLead } from './analytics';
import { REVIEW_MODE } from '../lib/review';
import { Turnstile, turnstileEnabled, notifyLead } from './notify';
import { announceLeadSent, AuvieSpot } from '../components/auvie/Auvie';

// One form for the whole site (Get Started guide, "The form"). Approved fields only; no child name or date of birth,
// no free-text medical box, no uploads.
const T = {
  en: {
    title: 'Start here',
    sub: 'Our team will reach out within 24 hours on business days.',
    name: 'Parent or guardian name', phone: 'Phone', email: 'Email', zip: 'ZIP code', lang: 'Preferred language',
    age: 'Child’s age', agePh: 'Choose an age range', ins: 'Insurance', insPh: 'Choose your plan',
    dx: 'Does your child have an autism diagnosis?', aba: 'Is your child getting ABA therapy now?', time: 'Best time to call',
    required: 'required', optional: 'optional',
    ages: ['Under 18 months', '18 months to 2', '3 to 5', '6 to 10', '11 to 16', '17 or older'],
    plans: ['Texas Medicaid', 'BCBS Medicaid', 'BCBS', 'Aetna', 'Curative', 'Cigna (in process)', 'Wellpoint (in process)', 'TRICARE (in process)', 'Other', 'Not sure'],
    dxOpts: ['Yes', 'No', 'Evaluation scheduled'], abaOpts: ['Yes, getting ABA now', 'No, still looking'], times: ['Morning', 'Midday', 'Afternoon'],
    dxLink: 'Getting an autism diagnosis', dxTo: '/autism-diagnosis',
    submit: 'Start here', sending: 'Sending…',
    thanks: 'Thank you for your interest in Auvia; our team will reach out to you within 24 hours during business days.',
    fail: `Something went wrong. Please call ${PHONE}.`,
    errName: 'Please enter your name.', errPhone: 'Please enter a phone number we can call.', errEmail: 'Please enter an email address, like name@example.com.',
    errZip: 'Please enter a 5-digit ZIP code.', errPick: 'Please choose one.',
    zipIn: 'This ZIP is usually inside our in-home area (about 10 miles around 75063).',
    zipOut: 'This ZIP may be outside our in-home area. Center visits are open to every family, and we will check your address with you.',
    consent: (<>By checking the box, and submitting this form, you consent to receive text messages (SMS) regarding, but not limited to answering your questions, providing follow-up, and general communication from Auvia Behavior Centers. Consent is not a condition of receiving services. Message frequency may vary. Message and data rates may apply. You can reply STOP to opt out of further messaging, reply HELP for assistance, or call {PHONE}. Please see our <Link to="/privacy">Privacy Policy</Link> for details.</>),
  },
  es: {
    title: 'Empiece aquí',
    sub: 'Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.',
    name: 'Nombre del padre, madre o tutor', phone: 'Teléfono', email: 'Correo electrónico', zip: 'Código postal', lang: 'Idioma preferido',
    age: 'Edad del niño', agePh: 'Elija un rango de edad', ins: 'Seguro', insPh: 'Elija su plan',
    dx: '¿Su hijo tiene diagnóstico de autismo?', aba: '¿Su hijo recibe terapia ABA ahora?', time: 'Mejor hora para llamarle',
    required: 'obligatorio', optional: 'opcional',
    ages: ['Menos de 18 meses', '18 meses a 2 años', '3 a 5 años', '6 a 10 años', '11 a 16 años', '17 años o más'],
    plans: ['Medicaid de Texas', 'BCBS Medicaid', 'BCBS', 'Aetna', 'Curative', 'Cigna (en proceso)', 'Wellpoint (en proceso)', 'TRICARE (en proceso)', 'Otro', 'No estoy seguro'],
    dxOpts: ['Sí', 'No', 'Evaluación programada'], abaOpts: ['Sí, ya recibe ABA', 'No, estamos buscando'], times: ['Mañana', 'Mediodía', 'Tarde'],
    dxLink: 'Cómo obtener un diagnóstico de autismo', dxTo: '/es/diagnostico-autismo',
    submit: 'Empiece aquí', sending: 'Enviando…',
    thanks: 'Gracias por su interés en Auvia; nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.',
    fail: `Algo salió mal. Llame al ${PHONE}.`,
    errName: 'Escriba su nombre.', errPhone: 'Escriba un número de teléfono al que podamos llamar.', errEmail: 'Escriba un correo electrónico, por ejemplo nombre@ejemplo.com.',
    errZip: 'Escriba un código postal de 5 dígitos.', errPick: 'Elija una opción.',
    zipIn: 'Este código postal suele estar dentro de nuestra área de terapia en casa (unas 10 millas alrededor de 75063).',
    zipOut: 'Este código postal podría estar fuera de nuestra área de terapia en casa. Todas las familias pueden venir al centro, y revisaremos su dirección con usted.',
    consent: (<>Al marcar la casilla y enviar este formulario, usted acepta recibir mensajes de texto (SMS) de Auvia Behavior Centers, entre otros, para responder sus preguntas, darle seguimiento y comunicarnos con usted en general. El consentimiento no es una condición para recibir servicios. La frecuencia de los mensajes puede variar. Pueden aplicarse tarifas de mensajes y datos. Puede responder STOP para dejar de recibir mensajes, responder HELP para recibir ayuda o llamar al {PHONE}. Consulte nuestra <Link to="/privacy">Política de privacidad</Link> para más detalles.</>),
  },
} as const;

// Stored values stay in English so the admin dashboard reads the same words for every lead.
const VALUES = {
  ages: T.en.ages, plans: T.en.plans, dx: T.en.dxOpts, aba: T.en.abaOpts, times: T.en.times,
};

// ZIP codes generally inside about 10 miles of 75063 (Irving, Las Colinas, Valley Ranch, Coppell, Farmers Branch,
// parts of Grapevine, Euless and northwest Dallas). This is a hint only; the team confirms each address.
const IN_HOME_ZIPS = new Set(['75038', '75039', '75060', '75061', '75062', '75063', '75019', '75234', '75261', '75220', '75229', '75247', '75050', '75006', '76051', '76039', '76040', '75244', '75235']);

type State = {
  name: string; phone: string; email: string; zip: string; language: 'English' | 'Spanish';
  age: string; insurance: string; diagnosis: string; aba: string; time: string; consent: boolean; company: string;
};
type Errors = Partial<Record<keyof State, string>>;

function splitName(full: string) {
  const parts = full.trim().replace(/\s+/g, ' ').split(' ');
  const firstName = parts.shift() ?? '';
  return { firstName: firstName.slice(0, 100), lastName: (parts.join(' ') || '-').slice(0, 100) };
}

function sourceFields(lang: Lang) {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search);
  return {
    pageLanguage: lang,
    pageUrl: `${window.location.origin}${window.location.pathname}`.slice(0, 300),
    utmSource: (q.get('utm_source') ?? '').slice(0, 100),
    utmMedium: (q.get('utm_medium') ?? '').slice(0, 100),
    utmCampaign: (q.get('utm_campaign') ?? '').slice(0, 100),
    referrer: (document.referrer ?? '').slice(0, 300),
  };
}

function Choices({ formId, name, legend, options, values, value, onChange, error, required, t }: { name: keyof State; legend: string; options: readonly string[]; values: readonly string[]; value: string; onChange: (v: string) => void; error?: string; required?: boolean; formId: string; t: typeof T['en'] | typeof T['es'] }) {
  const errId = `${formId}-${String(name)}-err`;
  return (
    <fieldset className="fieldset" aria-describedby={error ? errId : undefined}>
      <legend>{legend} <span className="req">({required ? t.required : t.optional})</span></legend>
      <div className="choices" role="radiogroup" aria-required={required || undefined} aria-invalid={error ? true : undefined}>
        {options.map((label, i) => (
          <label className="choice" key={values[i]}>
            <input type="radio" id={i === 0 ? `${formId}-${String(name)}` : undefined} name={String(name)} value={values[i]} checked={value === values[i]} onChange={() => onChange(values[i])} />
            <span>{label}</span>
          </label>
        ))}
      </div>
      {error && <p className="err" id={errId} role="alert">{error}</p>}
    </fieldset>
  );
}

export function LeadForm({ lang, id = 'start-form', headingLevel = 2, bare = false }: { lang: Lang; id?: string; headingLevel?: 2 | 3; bare?: boolean }) {
  const { pathname } = useLocation();
  const spot = pathname !== '/get-started' && pathname !== '/es/como-empezar' && <AuvieSpot pose="point" size={140} className="auvie-spot--form" />;
  const cardClass = bare ? 'form-card form-card--bare' : 'form-card';
  const t = T[lang];
  const [s, setS] = React.useState<State>({ name: '', phone: '', email: '', zip: '', language: lang === 'es' ? 'Spanish' : 'English', age: '', insurance: '', diagnosis: '', aba: '', time: '', consent: false, company: '' });
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [captcha, setCaptcha] = React.useState('');
  const [captchaMissing, setCaptchaMissing] = React.useState(false);
  const onCaptcha = React.useCallback((t: string) => { setCaptcha(t); if (t) setCaptchaMissing(false); }, []);
  const thanksRef = React.useRef<HTMLDivElement>(null);
  const set = <K extends keyof State>(k: K, v: State[K]) => { setS((p) => ({ ...p, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined })); };

  React.useEffect(() => { if (status === 'done') thanksRef.current?.focus(); }, [status]);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!s.name.trim()) e.name = t.errName;
    if (s.phone.replace(/\D/g, '').length < 10) e.phone = t.errPhone;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim())) e.email = t.errEmail;
    if (!/^\d{5}$/.test(s.zip)) e.zip = t.errZip;
    if (!s.age) e.age = t.errPick;
    if (!s.insurance) e.insurance = t.errPick;
    if (!s.diagnosis) e.diagnosis = t.errPick;
    if (!s.aba) e.aba = t.errPick;
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (REVIEW_MODE) return;
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    if (s.company) { setStatus('done'); return; } // honeypot: quietly accept, save nothing
    if (turnstileEnabled && !captcha) { setCaptchaMissing(true); return; }
    setStatus('sending');
    try {
      const [{ db }, { collection, addDoc, serverTimestamp }] = await Promise.all([import('../lib/firebase'), import('firebase/firestore')]);
      const src = sourceFields(lang);
      await addDoc(collection(db, 'leads'), {
        ...splitName(s.name),
        fullName: s.name.trim().slice(0, 200),
        phone: s.phone.trim().slice(0, 20),
        email: s.email.trim().slice(0, 200),
        zipCode: s.zip,
        preferredLanguage: s.language,
        childAgeRange: s.age,
        insuranceProvider: s.insurance,
        diagnosis: s.diagnosis,
        currentlyInABA: s.aba,
        bestTimeToCall: s.time,
        smsConsent: Boolean(s.consent),
        formName: 'start-here',
        ...src,
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      trackLead(lang, (src as { utmSource?: string }).utmSource ?? '');
      notifyLead({ formName: 'start-here', language: lang, token: captcha, familyEmail: s.email.trim() });
      announceLeadSent();
      setStatus('done');
    } catch (err) {
      console.error('Lead form failed', err);
      setStatus('failed');
    }
  };

  const H = headingLevel === 3 ? 'h3' : 'h2';
  if (status === 'done') {
    return (
      <div className={cardClass} id={id}>
        {spot}
        <div className="form-thanks" ref={thanksRef} tabIndex={-1} role="status">{t.thanks}</div>
      </div>
    );
  }

  const zipHint = /^\d{5}$/.test(s.zip) ? (IN_HOME_ZIPS.has(s.zip) ? t.zipIn : t.zipOut) : '';
  const field = (k: 'name' | 'phone' | 'email' | 'zip', label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <label htmlFor={`${id}-${k}`}>{label} <span className="req">({t.required})</span></label>
      <input id={`${id}-${k}`} name={k} value={s[k]} required aria-required="true" aria-invalid={errors[k] ? true : undefined}
        aria-describedby={[errors[k] ? `${id}-${k}-err` : '', k === 'zip' && zipHint ? `${id}-zip-hint` : ''].filter(Boolean).join(' ') || undefined}
        onChange={(e) => set(k, k === 'zip' ? e.target.value.replace(/\D/g, '').slice(0, 5) : e.target.value)} {...props} />
      {errors[k] && <p className="err" id={`${id}-${k}-err`} role="alert">{errors[k]}</p>}
      {k === 'zip' && zipHint && <p className="hint" id={`${id}-zip-hint`}>{zipHint}</p>}
    </div>
  );
  const select = (k: 'age' | 'insurance', label: string, ph: string, options: readonly string[], values: readonly string[]) => (
    <div className="field">
      <label htmlFor={`${id}-${k}`}>{label} <span className="req">({t.required})</span></label>
      <select id={`${id}-${k}`} name={k} value={s[k]} required aria-required="true" aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `${id}-${k}-err` : undefined} onChange={(e) => set(k, e.target.value)}>
        <option value="">{ph}</option>
        {options.map((o, i) => <option key={values[i]} value={values[i]}>{o}</option>)}
      </select>
      {errors[k] && <p className="err" id={`${id}-${k}-err`} role="alert">{errors[k]}</p>}
    </div>
  );

  return (
    <form className={cardClass} id={id} onSubmit={onSubmit} noValidate aria-labelledby={`${id}-title`} lang={lang}>
      {spot}
      <H id={`${id}-title`}>{t.title}</H>
      <p style={{ marginTop: 6 }}>{t.sub}</p>
      <div className="form-grid">
        {field('name', t.name, { type: 'text', autoComplete: 'name', maxLength: 200 })}
        <div className="half">
          {field('phone', t.phone, { type: 'tel', autoComplete: 'tel', inputMode: 'tel', maxLength: 20, placeholder: '(___) ___-____' })}
          {field('email', t.email, { type: 'email', autoComplete: 'email', inputMode: 'email', maxLength: 200 })}
        </div>
        {field('zip', t.zip, { type: 'text', autoComplete: 'postal-code', inputMode: 'numeric', pattern: '[0-9]{5}', maxLength: 5, placeholder: '75063' })}
        <Choices formId={id} name="language" legend={t.lang} options={['English', 'Español']} values={['English', 'Spanish']} value={s.language} onChange={(v) => set('language', v as State['language'])} required t={t} />
        <div className="half">
          {select('age', t.age, t.agePh, t.ages, VALUES.ages)}
          {select('insurance', t.ins, t.insPh, t.plans, VALUES.plans)}
        </div>
        <div>
          <Choices formId={id} name="diagnosis" legend={t.dx} options={t.dxOpts} values={VALUES.dx} value={s.diagnosis} onChange={(v) => set('diagnosis', v)} error={errors.diagnosis} required t={t} />
          {s.diagnosis === 'No' && <p style={{ marginTop: 8 }}><Link className="prose-link" to={t.dxTo}>{t.dxLink} →</Link></p>}
        </div>
        <Choices formId={id} name="aba" legend={t.aba} options={t.abaOpts} values={VALUES.aba} value={s.aba} onChange={(v) => set('aba', v)} error={errors.aba} required t={t} />
        <Choices formId={id} name="time" legend={t.time} options={t.times} values={VALUES.times} value={s.time} onChange={(v) => set('time', v)} t={t} />
        <label className="consent">
          <input type="checkbox" name="consent" checked={s.consent} onChange={(e) => set('consent', e.target.checked)} />
          <span>{t.consent}</span>
        </label>
        <div className="hp" aria-hidden="true">
          <label htmlFor={`${id}-company`}>Company</label>
          <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" value={s.company} onChange={(e) => set('company', e.target.value)} />
        </div>
        <Turnstile onToken={onCaptcha} lang={lang} />
        {captchaMissing && <p className="form-error" role="alert">{lang === 'es' ? 'Espere un momento mientras verificamos que no es un robot e intente de nuevo.' : 'Please wait a moment while we check you are not a robot, then try again.'}</p>}
        {status === 'failed' && <p className="form-error" role="alert">{t.fail} <a href={`tel:${PHONE_TEL}`} className="prose-link">{PHONE}</a></p>}
        <button type="submit" className="btn btn-blue submit" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.submit}</button>
      </div>
    </form>
  );
}
