import { ExternalLink } from 'lucide-react';
import { ADDRESS, NAME } from '../facts';

export function CenterMap({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const q = encodeURIComponent(`${NAME}, ${ADDRESS}`);
  return (
    <div className="card" style={{ padding: 12 }}>
      <iframe title={lang === 'es' ? 'Mapa del centro de Auvia en Irving' : 'Map of Auvia Behavior Centers in Irving'} src={`https://maps.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        style={{ width: '100%', height: 320, border: 0, borderRadius: 24, display: 'block' }} />
      <p style={{ padding: '12px 8px 4px' }}>
        <a className="prose-link" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
          {lang === 'es' ? 'Abrir en Google Maps' : 'Open in Google Maps'} <ExternalLink size={14} aria-hidden="true" style={{ display: 'inline' }} /><span className="sr-only"> {lang === 'es' ? '(pestaña nueva)' : '(opens in a new tab)'}</span>
        </a>
      </p>
    </div>
  );
}
