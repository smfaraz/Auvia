// New-enquiry email system (Get Started guide, "Where the lead goes").
// 1. Checks the Cloudflare Turnstile token (spam protection without puzzles) when TURNSTILE_SECRET_KEY is set.
// 2. Sends an alert to Auvia's inbox with NO form answers, only a link to the admin dashboard.
// 3. Sends the family a welcome email with the approved thank-you text (no registration link).
// Emails go through Resend (https://resend.com) when RESEND_API_KEY is set; otherwise this endpoint does nothing.
//
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY        Resend API key
//   ALERT_EMAIL_FROM      Sender, e.g. "Auvia Website <website@auviatherapy.com>" (domain verified in Resend)
//   ALERT_EMAIL_TO        Inbox for alerts (default admin@auviatherapy.com)
//   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret key
const SITE = 'https://www.auviatherapy.com';
const FORMS = { 'start-here': 'enquiry', referral: 'referral' };
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

export const WELCOME = {
  en: {
    subject: 'Thank you for contacting Auvia Behavior Centers',
    text: 'Thank you for your interest in Auvia; our team will reach out to you within 24 hours during business days.\n\nIf you have a question before then, call us at (945) 758-1087.\n\nAuvia Behavior Centers\n3100 Premier Dr, Suite 208, Irving, TX 75063',
  },
  es: {
    subject: 'Gracias por comunicarse con Auvia Behavior Centers',
    text: 'Gracias por su interés en Auvia; nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.\n\nSi tiene alguna pregunta antes, llámenos al (945) 758-1087. Le atendemos en español.\n\nAuvia Behavior Centers\n3100 Premier Dr, Suite 208, Irving, TX 75063',
  },
};

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { checked: false, ok: true };
  if (typeof token !== 'string' || !token) return { checked: true, ok: false };
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = await r.json().catch(() => ({}));
  return { checked: true, ok: Boolean(data.success) };
}

async function sendEmail({ to, subject, text, replyTo }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ALERT_EMAIL_FROM;
  if (!key || !from) return 'skipped';
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  return r.ok ? 'sent' : 'failed';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const kind = FORMS[body.formName];
  if (!kind) return res.status(400).json({ error: 'Unknown form' });
  const lang = body.language === 'es' ? 'es' : 'en';

  const ip = (req.headers?.['x-forwarded-for'] || '').toString().split(',')[0].trim();
  const captcha = await verifyTurnstile(body.token, ip);
  if (!captcha.ok) return res.status(403).json({ error: 'Spam check failed' });

  // Alert: no names, answers or contact details in the email body, only where to look.
  const alert = await sendEmail({
    to: process.env.ALERT_EMAIL_TO || 'admin@auviatherapy.com',
    subject: kind === 'referral' ? 'New referral on the website' : 'New enquiry on the website',
    text: `A new ${kind} was submitted on auviatherapy.com (${lang === 'es' ? 'Spanish' : 'English'} form).\n\nOpen the admin dashboard to see it: ${SITE}/admin/dashboard\n\nFor privacy, this email does not include the family's answers.`,
  });

  // Welcome email to the family: only when the spam check actually ran, so this can't be used to send email to anyone.
  let welcome = 'skipped';
  const familyEmail = typeof body.familyEmail === 'string' ? body.familyEmail.trim() : '';
  if (kind === 'enquiry' && captcha.checked && EMAIL_RE.test(familyEmail)) {
    welcome = await sendEmail({ to: familyEmail, subject: WELCOME[lang].subject, text: WELCOME[lang].text, replyTo: process.env.ALERT_EMAIL_TO || 'admin@auviatherapy.com' });
  }
  return res.status(200).json({ ok: true, alert, welcome, spamCheck: captcha.checked ? 'passed' : 'not configured' });
}
