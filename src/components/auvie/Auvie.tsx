import React, { useCallback, useEffect, useRef, useState } from 'react';
import { burstConfetti } from '../../lib/confetti';

// Auvie, the orange brand mascot, as a living SVG shared by the corner buddy and the page mascots.
export type Mood = 'calm' | 'happy' | 'talk' | 'sleepy' | 'surprised';
export type Pose = 'none' | 'wave' | 'clipboard' | 'card' | 'book' | 'point';
export type Move = 'hop' | 'wiggle' | 'peek' | 'nod' | 'jump' | 'spin' | 'enter' | 'stretch' | 'dance' | null;
export const MOVE_MS: Record<Exclude<Move, null>, number> = { hop: 700, wiggle: 900, peek: 1500, nod: 900, jump: 900, spin: 1000, enter: 1200, stretch: 1300, dance: 1800 };

/** Fired by the site's forms after a family's form is saved. */
export const LEAD_SENT_EVENT = 'auvia:lead-sent';
export function announceLeadSent() {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(LEAD_SENT_EVENT));
}

const ARM = '#ff8000';
const ARM_EDGE = '#e86f00';

function PoseProps({ pose }: { pose: Pose }) {
  switch (pose) {
    case 'wave':
      return (
        <g className="auvie-arm auvie-arm--wave">
          <ellipse cx="438" cy="196" rx="30" ry="50" fill={ARM} stroke={ARM_EDGE} strokeWidth="6" />
        </g>
      );
    case 'point':
      return (
        <g className="auvie-arm auvie-arm--point">
          <ellipse cx="-14" cy="250" rx="52" ry="26" fill={ARM} stroke={ARM_EDGE} strokeWidth="6" />
        </g>
      );
    case 'clipboard':
      return (
        <g className="auvie-prop auvie-prop--clipboard">
          <rect x="246" y="288" width="168" height="196" rx="16" fill="#c98a4b" stroke="#19332f" strokeWidth="6" />
          <rect x="264" y="318" width="132" height="152" rx="8" fill="#fff" />
          <rect x="300" y="276" width="60" height="28" rx="10" fill="#8fa3a1" stroke="#19332f" strokeWidth="5" />
          {[0, 1, 2].map((i) => (
            <g key={i} className="auvie-tick" style={{ ['--i' as string]: i } as React.CSSProperties}>
              <path d={`M280 ${350 + i * 38} l10 10 l18 -20`} stroke="#16665b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="318" y={`${348 + i * 38}`} width="62" height="10" rx="5" fill="#c4f1dc" />
            </g>
          ))}
          <ellipse cx="248" cy="380" rx="26" ry="34" fill={ARM} stroke={ARM_EDGE} strokeWidth="6" />
        </g>
      );
    case 'card':
      return (
        <g className="auvie-prop auvie-prop--card">
          <g transform="rotate(-12 420 205)">
            <rect x="330" y="150" width="180" height="114" rx="16" fill="#3877f8" stroke="#19332f" strokeWidth="6" />
            <rect x="330" y="176" width="180" height="20" fill="#19332f" opacity=".85" />
            <rect x="348" y="212" width="70" height="12" rx="6" fill="#fff" />
            <rect x="348" y="232" width="46" height="10" rx="5" fill="#dce8ff" />
            <circle cx="476" cy="230" r="20" fill="#c4f1dc" stroke="#19332f" strokeWidth="4" />
            <path d="M466 230 l7 7 l13 -14" stroke="#16665b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
          <ellipse cx="350" cy="262" rx="28" ry="36" fill={ARM} stroke={ARM_EDGE} strokeWidth="6" />
        </g>
      );
    case 'book':
      return (
        <g className="auvie-prop auvie-prop--book">
          <path d="M110 344 L210 362 L310 344 L310 446 L210 464 L110 446 Z" fill="#16665b" stroke="#19332f" strokeWidth="6" strokeLinejoin="round" />
          <path d="M120 340 L208 356 L208 448 L120 432 Z" fill="#fff" stroke="#19332f" strokeWidth="5" strokeLinejoin="round" />
          <path className="auvie-page" d="M212 356 L300 340 L300 432 L212 448 Z" fill="#fff" stroke="#19332f" strokeWidth="5" strokeLinejoin="round" />
          {[0, 1, 2].map((i) => <path key={i} d={`M136 ${370 + i * 18} L192 ${380 + i * 18}`} stroke="#c8cfcd" strokeWidth="6" strokeLinecap="round" />)}
          {[0, 1, 2].map((i) => <path key={`r${i}`} d={`M228 ${380 + i * 18} L284 ${370 + i * 18}`} stroke="#c8cfcd" strokeWidth="6" strokeLinecap="round" />)}
          <ellipse cx="96" cy="400" rx="26" ry="34" fill={ARM} stroke={ARM_EDGE} strokeWidth="6" />
          <ellipse cx="324" cy="400" rx="26" ry="34" fill={ARM} stroke={ARM_EDGE} strokeWidth="6" />
        </g>
      );
    default:
      return null;
  }
}

export function AuvieFace({ mood, pose = 'none', uid }: { mood: Mood; pose?: Pose; uid: string }) {
  const wide = pose !== 'none';
  return (
    <svg viewBox={wide ? '-80 -10 600 500' : '0 0 420 444'} className="auvie-svg" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e3501a" stopOpacity=".95" />
          <stop offset="100%" stopColor="#ff8000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-shine`} cx="35%" cy="22%" r="70%">
          <stop offset="0%" stopColor="#ffa640" />
          <stop offset="60%" stopColor="#ff8000" />
          <stop offset="100%" stopColor="#f06f00" />
        </radialGradient>
      </defs>
      {(pose === 'wave' || pose === 'point') && <PoseProps pose={pose} />}
      <path className="auvie-body" fill={`url(#${uid}-shine)`} d="M10 92 C40 82 100 86 128 88 C140 50 160 12 175 4 C205 25 230 45 252 60 C290 35 330 25 368 22 C395 80 420 160 418 250 C416 360 320 440 210 440 C100 440 20 380 12 270 C6 200 2 130 10 92 Z" />
      <g className="auvie-eye">
        <circle cx="160" cy="205" r="62" fill="#fff" />
        <g className="auvie-pupil">
          <circle cx="166" cy="214" r="44" fill="#111" />
          <circle cx="182" cy="194" r="17" fill="#fff" />
          <circle cx="146" cy="234" r="8" fill="#fff" />
        </g>
        <circle className="auvie-lid" cx="160" cy="205" r="66" fill="#ff8a14" />
      </g>
      <g className="auvie-eye">
        <circle cx="268" cy="185" r="60" fill="#fff" />
        <g className="auvie-pupil">
          <circle cx="272" cy="194" r="42" fill="#111" />
          <circle cx="288" cy="175" r="16" fill="#fff" />
          <circle cx="253" cy="213" r="8" fill="#fff" />
        </g>
        <circle className="auvie-lid" cx="268" cy="185" r="64" fill="#ff8a14" />
      </g>
      <path className="auvie-lash" d="M108 214 Q160 246 212 214" stroke="#111" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path className="auvie-lash" d="M218 194 Q268 224 318 194" stroke="#111" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path fill="#ff8000" d="M92 270 C100 236 150 226 190 250 C215 266 214 320 188 350 C160 382 100 372 86 330 C80 310 86 288 92 270 Z" />
      <path fill="#ff8000" d="M252 248 C280 224 338 226 356 262 C372 296 356 344 322 356 C288 368 252 340 246 304 C242 282 244 262 252 248 Z" />
      <ellipse className="auvie-blush" cx="150" cy="310" rx="46" ry="58" fill={`url(#${uid}-blush)`} transform="rotate(-18 150 310)" />
      <ellipse className="auvie-blush" cx="305" cy="296" rx="44" ry="56" fill={`url(#${uid}-blush)`} transform="rotate(-18 305 296)" />
      <g className={`auvie-mouth is-${mood}`}>
        <ellipse className="m-o" cx="226" cy="276" rx="13" ry="21" fill="#111" transform="rotate(-8 226 276)" />
        <path className="m-smile" d="M196 268 Q226 306 258 266 Q228 286 196 268 Z" fill="#111" />
        <ellipse className="m-wow" cx="226" cy="280" rx="19" ry="27" fill="#111" />
        <path className="m-sleep" d="M212 280 Q226 288 240 280" stroke="#111" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
      {pose !== 'none' && pose !== 'wave' && pose !== 'point' && <PoseProps pose={pose} />}
    </svg>
  );
}

/** Blinking, eyes that follow the pointer (or a fixed gaze), and a body lean. Writes CSS variables on the root. */
export function useAuvieLife(root: React.RefObject<HTMLElement | null>, opts: { gaze?: { x: number; y: number } } = {}) {
  const [blink, setBlink] = useState(false);
  const lastActive = useRef(Date.now());
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    let t = 0;
    const next = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        if (Math.random() < 0.25) window.setTimeout(() => { setBlink(true); window.setTimeout(() => setBlink(false), 120); }, 280);
        next();
      }, 2500 + Math.random() * 3500);
    };
    next();
    return () => clearTimeout(t);
  }, []);

  const lookAt = useCallback((x: number, y: number) => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * 0.45);
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 260);
    el.style.setProperty('--px', `${((dx / d) * 11 * k).toFixed(1)}px`);
    el.style.setProperty('--py', `${((dy / d) * 9 * k).toFixed(1)}px`);
    el.style.setProperty('--lean', `${Math.max(-8, Math.min(8, dx / 70)).toFixed(1)}deg`);
  }, [root]);

  useEffect(() => {
    if (reduced) return;
    const el0 = root.current;
    if (opts.gaze && el0) { el0.style.setProperty('--px', `${opts.gaze.x}px`); el0.style.setProperty('--py', `${opts.gaze.y}px`); }
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      lastActive.current = Date.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => lookAt(e.clientX, e.clientY));
    };
    const wander = window.setInterval(() => {
      const el = root.current;
      if (!el || Date.now() - lastActive.current < 3000) return;
      if (opts.gaze) { el.style.setProperty('--px', `${opts.gaze.x}px`); el.style.setProperty('--py', `${opts.gaze.y}px`); el.style.setProperty('--lean', '0deg'); return; }
      const r = el.getBoundingClientRect();
      lookAt(r.left + r.width / 2 + (Math.random() - 0.5) * 600, r.top + (Math.random() - 0.3) * 400);
    }, 2200);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); clearInterval(wander); cancelAnimationFrame(frame); };
  }, [root, lookAt, reduced, opts.gaze]);

  return { blink, lookAt, lastActive, reduced };
}

/** Celebration: confetti from Auvie, a happy dance. */
export function celebrateAt(el: HTMLElement | null) {
  const r = el?.getBoundingClientRect();
  burstConfetti(r ? r.left + r.width / 2 : undefined, r ? r.top + r.height * 0.3 : undefined, 70);
}

/** A place on a page worth a visit. It only reserves the space: the one travelling Auvie (AuvieBuddy) comes and poses here. */
export function AuvieSpot({ pose, className = '', size = 170 }: { pose: Exclude<Pose, 'none'>; className?: string; size?: number }) {
  return <div data-auvie-spot={pose} className={`auvie-spot ${className}`} style={{ width: size }} />;
}
