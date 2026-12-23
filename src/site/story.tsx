import React from 'react';
import { Scene, MiniAuvie, type SceneName } from '../components/auvie/scenes';
import type { Lang } from './routes';

export { Scene, type SceneName };
export const ROUTINE_SCENES: SceneName[] = ['potty', 'dress', 'brush', 'bed', 'bath', 'door'];
export const STANDARD_SCENES: SceneName[] = ['clipboard', 'quiet', 'coach', 'chart', 'shield', 'books', 'letter'];
type Tone = 'sun' | 'mint' | 'sky' | 'lavender' | 'peach';

/** Full-width story row: the text on one side, Auvie living it on the other. */
export function Story({ title, id, scene, tone, flip, children }: { title: React.ReactNode; id: string; scene: SceneName; tone?: Tone; flip?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`story ${tone ? `story--${tone}` : ''} ${flip ? 'story--flip' : ''}`} aria-labelledby={`${id}-h`}>
      <div className="wrap story__grid">
        <div className="story__art"><Scene name={scene} /></div>
        <div className="story__text"><h2 id={`${id}-h`}>{title}</h2>{children}</div>
      </div>
    </section>
  );
}

/** A day (or a journey) as a path of picture stops. */
export function Trail({ items }: { items: [SceneName, React.ReactNode][] }) {
  return (
    <ol className="trail">
      {items.map(([scene, text], i) => <li key={i}><Scene name={scene} /><p>{text}</p></li>)}
    </ol>
  );
}

const DAY = {
  en: [['Mornings', '8 AM'], ['Mealtimes', '11 AM'], ['Play', '2 PM'], ['Bath', '5 PM'], ['Bedtime', '7 PM']],
  es: [['Las mañanas', '8 a. m.'], ['Las comidas', '11 a. m.'], ['El juego', '2 p. m.'], ['El baño', '5 p. m.'], ['La hora de dormir', '7 p. m.']],
};
const DAY_SCENES: SceneName[] = ['dress', 'kitchen', 'play', 'bath', 'bed'];

/** Move through a family's day, 8 AM to 8 PM: the sky changes and Auvie does each routine. */
export function DayAtHome({ lang = 'en', title }: { lang?: Lang; title: string }) {
  const [at, setAt] = React.useState(0);
  const items = DAY[lang];
  return (
    <section id="day" className="day" data-at={at} aria-labelledby="day-h">
      <div className="day__orb" style={{ ['--i' as string]: at } as React.CSSProperties} aria-hidden="true" />
      <div className="wrap">
        <h2 id="day-h">{title}</h2>
        <div className="day__stage" aria-hidden="true">
          {DAY_SCENES.map((s, i) => <div key={s} className={`day__scene ${i === at ? 'is-on' : ''}`}><Scene name={s} /></div>)}
        </div>
        <div className="day__tabs" role="group" aria-label={title}>
          {items.map(([name, time], i) => (
            <button key={name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}><strong>{name}</strong><span>{time}</span></button>
          ))}
        </div>
      </div>
    </section>
  );
}

const FINDS: { en: string; es: string; x: number; y: number; art: React.ReactNode }[] = [
  { en: 'Star', es: 'Estrella', x: 12, y: 22, art: <path d="M40 8 L50 30 L74 32 L56 48 L62 72 L40 59 L18 72 L24 48 L6 32 L30 30 Z" fill="#ffc93c" /> },
  { en: 'Shell', es: 'Concha', x: 15, y: 72, art: <><path d="M40 70 C8 62 2 34 14 22 Q24 8 40 10 Q56 8 66 22 C78 34 72 62 40 70 Z" fill="#ffd9cc" /><path d="M40 68 V14 M40 68 L20 22 M40 68 L60 22" fill="none" /></> },
  { en: 'Butterfly', es: 'Mariposa', x: 50, y: 11, art: <><path d="M40 40 C20 4 0 18 8 38 C12 48 28 46 40 40 C24 48 14 60 22 70 C32 76 40 56 40 40 C40 56 48 76 58 70 C66 60 56 48 40 40 C52 46 68 48 72 38 C80 18 60 4 40 40 Z" fill="#8c7ef2" /><path d="M40 26 V62" /></> },
  { en: 'Snail', es: 'Caracol', x: 85, y: 74, art: <><path d="M8 66 H66 Q76 66 74 50 V34 M66 34 L62 24 M74 34 L78 24" fill="none" /><circle cx="36" cy="42" r="24" fill="#37c594" /><path d="M36 42 q8 -8 10 2 q-2 14 -16 8 q-10 -12 4 -22 q16 -4 22 10" fill="none" /></> },
  { en: 'Planet', es: 'Planeta', x: 87, y: 21, art: <><circle cx="40" cy="40" r="22" fill="#f25a34" /><path d="M20 48 C-6 62 10 68 40 52 S84 22 60 28" fill="none" /></> },
];

/** "Ooo!" Tap something new and Auvie looks at it, amazed. */
export function Discovery({ lang = 'en', title, children }: { lang?: Lang; title: string; children?: React.ReactNode }) {
  const [on, setOn] = React.useState<number | null>(null);
  const f = on === null ? null : FINDS[on];
  const look: [number, number] = f ? [(f.x - 50) / 2.1, (f.y - 46) / 2.4] : [0, 0];
  return (
    <section id="discovery" className="story story--lavender" aria-labelledby="discovery-h">
      <div className="wrap story__grid">
        <div className="finds">
          {FINDS.map((x, i) => (
            <button key={x.en} type="button" className={`finds__item ${on === i ? 'is-on' : ''}`} style={{ left: `${x.x}%`, top: `${x.y}%` }} aria-label={x[lang]} aria-pressed={on === i} onClick={() => setOn(i)}>
              <svg viewBox="0 0 80 80" aria-hidden="true" stroke="#19332f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{x.art}</svg>
            </button>
          ))}
          <svg className="finds__auvie" viewBox="0 0 240 240" aria-hidden="true"><ellipse cx="120" cy="226" rx="66" ry="9" fill="#19332f" opacity=".16" /><g key={on ?? 'x'} className={f ? 'sc-surprise' : undefined}><MiniAuvie x={120} y={224} s={0.46} face={f ? 'wow' : 'smile'} look={look} /></g></svg>
          <p className="finds__say" aria-live="polite">{f ? <><b>{lang === 'es' ? '¡Ooo!' : 'Ooo!'}</b> {f[lang]}</> : null}</p>
        </div>
        <div className="story__text"><h2 id="discovery-h">{title}</h2>{children}</div>
      </div>
    </section>
  );
}

// Rough positions for a friendly picture, not a survey map. The dashed ring stands for the in-home area.
const TOWNS: { en: string; es?: string; x: number; y: number }[] = [
  { en: 'Coppell', x: 372, y: 96 }, { en: 'Valley Ranch', x: 470, y: 142 }, { en: 'Farmers Branch', x: 700, y: 118 },
  { en: 'Grapevine', x: 168, y: 130 }, { en: 'Euless', x: 190, y: 366 }, { en: 'Irving', x: 452, y: 386 }, { en: 'Northwest Dallas', es: 'Noroeste de Dallas', x: 716, y: 300 },
];
const PHONE_AT = [[150, 108], [226, 170], [326, 66], [84, 210], [66, 424], [214, 446], [298, 502]];
export function AreaPicture({ lang = 'en' }: { lang?: Lang }) {
  const names = TOWNS.map((t) => (lang === 'es' && t.es) || t.en);
  return (
    <figure className="area" role="img" aria-label={lang === 'es' ? `Dibujo del área: nuestro centro en Las Colinas y ${names.join(', ')}` : `Illustrated area map: our center in Las Colinas with ${names.join(', ')}`}>
      <svg className="area__wide" viewBox="0 0 880 470" aria-hidden="true">
        <rect width="880" height="470" fill="#c4f1dc" />
        <path d="M-10 196 Q180 160 330 212 T610 214 T900 176" fill="none" stroke="#fff" strokeWidth="26" /><path d="M280 -10 Q300 130 330 212 T360 490" fill="none" stroke="#fff" strokeWidth="20" /><path d="M560 -10 Q620 120 610 214 T640 490" fill="none" stroke="#fff" strokeWidth="26" /><path d="M-10 420 Q200 400 360 430 T900 410" fill="none" stroke="#fff" strokeWidth="18" />
        <path d="M60 28 q74 -26 92 30 q-20 46 -80 26 q-52 -22 -12 -56 Z" fill="#8fd0ff" /><path d="M790 330 q60 -16 66 34 q-20 38 -66 20 q-34 -28 0 -54 Z" fill="#8fd0ff" />
        {[[70, 250], [110, 292], [240, 276], [800, 70], [838, 110], [540, 440], [250, 60], [820, 250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0 v18" stroke="#19332f" strokeWidth="5" strokeLinecap="round" /><circle cy="-12" r="18" fill="#37c594" stroke="#19332f" strokeWidth="4" /></g>)}
        <ellipse className="sc-pulse" cx="500" cy="238" rx="318" ry="208" fill="#ffc93c" opacity=".2" /><ellipse className="area__ring" cx="500" cy="238" rx="318" ry="208" fill="none" stroke="#19332f" strokeWidth="5" strokeDasharray="4 17" strokeLinecap="round" />
        <g transform="translate(500 292)"><ellipse rx="66" ry="9" cy="3" fill="#19332f" opacity=".18" /><MiniAuvie x={0} y={0} s={0.3} face="wow" look={[0, -10]} arms={[[14, 120, -26], [424, 120, 26]]} /></g>
        <g fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="21" textAnchor="middle">
          <g transform="translate(500 316)"><rect x="-82" y="-3" width="164" height="38" rx="19" fill="#16665b" stroke="#19332f" strokeWidth="4" /><text y="23" fill="#fff">Las Colinas</text></g>
          {TOWNS.map((t, i) => { const w = names[i].length * 11.5 + 38; return <g key={t.en} transform={`translate(${t.x} ${t.y})`}><rect x={-w / 2} y="-19" width={w} height="38" rx="19" fill="#fff" stroke="#19332f" strokeWidth="4" /><text y="7" fill="#19332f">{names[i]}</text></g>; })}
        </g>
      </svg>
      <svg className="area__phone" viewBox="0 0 440 560" aria-hidden="true">
        <rect width="440" height="560" fill="#c4f1dc" />
        <path d="M-10 250 Q110 210 200 262 T450 230" fill="none" stroke="#fff" strokeWidth="24" /><path d="M120 -10 Q110 130 200 262 T190 570" fill="none" stroke="#fff" strokeWidth="20" /><path d="M340 -10 Q380 150 330 250 T360 570" fill="none" stroke="#fff" strokeWidth="22" />
        <ellipse className="sc-pulse" cx="220" cy="282" rx="204" ry="246" fill="#ffc93c" opacity=".2" /><ellipse cx="220" cy="282" rx="204" ry="246" fill="none" stroke="#19332f" strokeWidth="5" strokeDasharray="4 17" strokeLinecap="round" />
        <g transform="translate(220 344)"><ellipse rx="66" ry="9" cy="3" fill="#19332f" opacity=".18" /><MiniAuvie x={0} y={0} s={0.3} face="wow" look={[0, -10]} arms={[[14, 120, -26], [424, 120, 26]]} /></g>
        <g fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="21" textAnchor="middle">
          <g transform="translate(220 366)"><rect x="-82" y="-3" width="164" height="38" rx="19" fill="#16665b" stroke="#19332f" strokeWidth="4" /><text y="23" fill="#fff">Las Colinas</text></g>
          {TOWNS.map((t, i) => { const w = names[i].length * 11.5 + 38; const [x, y] = PHONE_AT[i]; return <g key={t.en} transform={`translate(${x} ${y})`}><rect x={-w / 2} y="-19" width={w} height="38" rx="19" fill="#fff" stroke="#19332f" strokeWidth="4" /><text y="7" fill="#19332f">{names[i]}</text></g>; })}
        </g>
      </svg>
    </figure>
  );
}
