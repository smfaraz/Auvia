import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { PHONE_TEL } from './facts';
import { trackCall } from './analytics';

/** Phone-only "Call" and "Get started" bar (Get Started guide). Hidden while a form field is in use. */
export function StickyBar() {
  const { pathname } = useLocation();
  const es = pathname === '/es' || pathname.startsWith('/es/');
  const [typing, setTyping] = React.useState(false);
  React.useEffect(() => {
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input, select, textarea');
    const onIn = (e: FocusEvent) => { if (isField(e.target)) setTyping(true); };
    const onOut = (e: FocusEvent) => { if (isField(e.target)) setTyping(false); };
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    return () => { document.removeEventListener('focusin', onIn); document.removeEventListener('focusout', onOut); };
  }, []);
  if (typing) return null;
  const goToForm = (e: React.MouseEvent) => {
    const form = document.getElementById('start-form');
    if (!form) return;
    e.preventDefault();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <div className="sticky-bar" role="region" aria-label={es ? 'Llamar o empezar' : 'Call or start'}>
      <a href={`tel:${PHONE_TEL}`} className="btn btn-white" onClick={() => trackCall('sticky-bar')}><Phone size={18} aria-hidden="true" />{es ? 'Llamar' : 'Call'}</a>
      <Link to={es ? '/es/como-empezar#start-form' : '/get-started#start-form'} className="btn btn-blue" onClick={goToForm}>{es ? 'Empiece aquí' : 'Get started'}</Link>
    </div>
  );
}
