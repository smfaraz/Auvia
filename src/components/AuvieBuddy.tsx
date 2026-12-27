import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { AuvieFace, useAuvieLife, celebrateAt, LEAD_SENT_EVENT, MOVE_MS, type Mood, type Move, type Pose } from './auvie/Auvie';

// One Auvie for the whole site, and he travels. Pages mark places worth visiting with <AuvieSpot>; when one is on
// screen he hops over and poses there (waving, clipboard, insurance card, book, pointing at the form). When there is
// nothing to visit he comes home to the Chat button. He also breathes, blinks, watches the pointer, dozes and wakes.
const IDLE_MOVES: Exclude<Move, null>[] = ['hop', 'wiggle', 'peek', 'nod', 'stretch', 'spin'];
const SLEEP_AFTER_MS = 25000;
const VISIT_MS = 12000; // with two places on screen, he swaps after this long
const LINES = {
  en: ['Hi! I’m Auvie.', 'Ooo, hello!', 'Need help? Tap Chat!', 'Yay! 🎉', 'Hehe, that tickles!', 'Say “Ooo”!'],
  es: ['¡Hola! Soy Auvie.', '¡Ooo, hola!', '¿Necesita ayuda? Toque Chat.', '¡Yupi! 🎉', '¡Jeje, me hace cosquillas!', '¡Di “Ooo”!'],
};
const POSE_LINE: Record<Exclude<Pose, 'none'>, { en: string; es: string }> = {
  wave: { en: 'Hi there! 👋', es: '¡Hola! 👋' },
  clipboard: { en: 'Four easy steps!', es: '¡Cuatro pasos fáciles!' },
  card: { en: 'We check your plan for you!', es: '¡Revisamos su plan por usted!' },
  book: { en: 'Ooo, so much to learn!', es: '¡Ooo, cuánto aprender!' },
  point: { en: 'Get started! 👈', es: '¡Empiece aquí! 👈' },
};
const SENT = { en: 'Yay! Talk soon! 🎉', es: '¡Yupi! ¡Hablamos pronto! 🎉' };
const GAZE: Partial<Record<Pose, { x: number; y: number }>> = { book: { x: 0, y: 10 }, clipboard: { x: 6, y: 8 }, card: { x: 10, y: -2 }, point: { x: -10, y: 3 } };

type Place = HTMLElement | 'dock' | null;
interface Rect { x: number; y: number; w: number; h: number }

const poseOf = (p: Place): Pose => (p instanceof HTMLElement ? ((p.dataset.auvieSpot as Pose) || 'wave') : 'none');
/** Where Auvie's body sits inside a spot (the drawing leaves room around him for arms and props). */
function spotRect(el: HTMLElement): Rect {
  const r = el.getBoundingClientRect();
  const h = (r.width * 500) / 600;
  return { x: r.left + r.width * 0.133, y: r.top + h * 0.02, w: r.width * 0.7, h: h * 0.888 };
}
function onScreen(el: HTMLElement, margin: number) {
  const r = el.getBoundingClientRect();
  if (!r.width || r.right < 0 || r.left > window.innerWidth) return false;
  const cy = r.top + r.height / 2;
  const bottomBar = window.innerWidth < 768 ? 70 : 0;
  return cy > 60 + margin && cy < window.innerHeight - bottomBar - margin;
}

interface Props { onChat?: () => void; chatOpen?: boolean; chatAction?: string | null; onActionDone?: () => void; noChat?: boolean }

export default function AuvieBuddy({ onChat, chatOpen = false, chatAction = null, onActionDone, noChat = false }: Props) {
  const { pathname } = useLocation();
  const es = pathname === '/es' || pathname.startsWith('/es/');
  const lang = es ? 'es' : 'en';
  const [place, setPlace] = useState<Place>(noChat ? null : 'dock');
  const [flight, setFlight] = useState<{ from: Rect; to: HTMLElement | 'dock' } | null>(null);
  const pose = flight ? 'none' : poseOf(place);
  const figure = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const { blink, lastActive, reduced } = useAuvieLife(figure, { gaze: GAZE[pose] });
  const [move, setMove] = useState<Move>('enter');
  const [mood, setMood] = useState<Mood>('calm');
  const [bubble, setBubble] = useState<string | null>(null);
  const [bursts, setBursts] = useState<number[]>([]);
  const busy = useRef(false);
  const moveTimer = useRef(0);
  const moodTimer = useRef(0);
  const bubbleTimer = useRef(0);

  const play = useCallback((m: Exclude<Move, null>, done?: () => void) => {
    if (reduced) { done?.(); return; }
    clearTimeout(moveTimer.current);
    busy.current = true;
    setMove(null);
    requestAnimationFrame(() => setMove(m));
    moveTimer.current = window.setTimeout(() => { setMove(null); busy.current = false; }, MOVE_MS[m]);
    if (done) window.setTimeout(done, MOVE_MS[m]);
  }, [reduced]);
  const feel = useCallback((m: Mood, ms: number) => {
    clearTimeout(moodTimer.current);
    setMood(m);
    moodTimer.current = window.setTimeout(() => setMood('calm'), ms);
  }, []);
  const say = useCallback((text: string, ms = 2400) => {
    clearTimeout(bubbleTimer.current);
    setBubble(text);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
  }, []);
  useEffect(() => () => { clearTimeout(moveTimer.current); clearTimeout(moodTimer.current); clearTimeout(bubbleTimer.current); }, []);

  /* ---------- travelling ---------- */
  const placeRef = useRef<Place>(place);
  const flying = useRef(false);
  const lastRect = useRef<Rect | null>(null);
  const arrivedAt = useRef(Date.now());
  const greeted = useRef(new WeakSet<HTMLElement>());

  const rectOf = useCallback((p: HTMLElement | 'dock'): Rect | null => {
    if (p === 'dock') {
      const r = dock.current?.getBoundingClientRect();
      return r ? { x: r.left, y: r.top, w: r.width, h: r.height } : null;
    }
    return p.isConnected ? spotRect(p) : null;
  }, []);

  const land = useCallback((to: HTMLElement | 'dock') => {
    placeRef.current = to;
    arrivedAt.current = Date.now();
    flying.current = false;
    setPlace(to);
    setFlight(null);
    play('nod');
    feel('happy', 1600);
    if (to !== 'dock' && !greeted.current.has(to)) {
      greeted.current.add(to);
      say(POSE_LINE[poseOf(to) as Exclude<Pose, 'none'>][lang], 2600);
    }
  }, [play, feel, say, lang]);

  const goTo = useCallback((to: HTMLElement | 'dock') => {
    const from = lastRect.current;
    if (reduced || !from) { land(to); return; }
    // coming back from something that scrolled away: enter from the edge of the screen, not from far off it
    const y = Math.max(-from.h - 10, Math.min(window.innerHeight + 10, from.y));
    flying.current = true;
    setBubble(null);
    setFlight({ from: { ...from, y }, to });
  }, [land, reduced]);

  // decide where to be: a place on screen, otherwise home to the Chat button
  useEffect(() => {
    let lastScroll = 0;
    const onScroll = () => { lastScroll = Date.now(); };
    const started = Date.now();
    const think = () => {
      if (document.hidden || flying.current) return;
      const here = placeRef.current;
      if (here) { const r = rectOf(here); if (r) lastRect.current = r; }
      if (Date.now() - lastScroll < 180 || Date.now() - started < 1300) return; // let the page settle first
      if (figure.current?.querySelector(':focus-visible')) return; // don't run off from a keyboard user
      const spots = [...document.querySelectorAll<HTMLElement>('[data-auvie-spot]')];
      const others = spots.filter((s) => s !== here && onScreen(s, 40));
      if (here instanceof HTMLElement && here.isConnected && onScreen(here, 0)) {
        if (!others.length || Date.now() - arrivedAt.current < VISIT_MS) return;
      }
      const mid = window.innerHeight / 2;
      others.sort((a, b) => Math.abs(spotRect(a).y - mid) - Math.abs(spotRect(b).y - mid));
      let target: HTMLElement | 'dock' | undefined = others[0];
      if (!target && !noChat) target = 'dock';
      // no Chat button on this page: he waits at his place there instead
      if (!target) target = here instanceof HTMLElement && here.isConnected ? here : spots[0];
      if (target && target !== here) goTo(target);
    };
    const t = window.setInterval(think, 250);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearInterval(t); window.removeEventListener('scroll', onScroll); };
  }, [goTo, rectOf, noChat, pathname]);

  // the trip itself: an arc toward the destination, which may still be scrolling
  useLayoutEffect(() => {
    if (!flight) return;
    const { from, to } = flight;
    let frame = 0;
    let goal = rectOf(to) ?? from;
    const dist = Math.hypot(goal.x - from.x, goal.y - from.y);
    const ms = Math.max(650, Math.min(1300, 450 + dist * 0.8));
    const arc = Math.min(150, 40 + dist * 0.25);
    const lean = Math.max(-16, Math.min(16, (goal.x - from.x) / 20));
    const t0 = performance.now();
    const step = (now: number) => {
      const el = figure.current;
      const next = rectOf(to);
      if (!next) { flying.current = false; placeRef.current = null; setFlight(null); setPlace(null); return; } // it left the page mid-trip
      goal = next;
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      const k = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const at = (a: number, b: number) => a + (b - a) * k;
      const r = { x: at(from.x, goal.x), y: at(from.y, goal.y) - Math.sin(Math.PI * t) * arc, w: at(from.w, goal.w), h: at(from.h, goal.h) };
      lastRect.current = r;
      if (el) {
        el.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
        el.style.width = `${r.w}px`;
        el.style.height = `${r.h}px`;
        el.style.setProperty('--lean', `${(lean * Math.sin(Math.PI * t)).toFixed(1)}deg`);
      }
      if (t < 1) frame = requestAnimationFrame(step); else land(to);
    };
    step(t0);
    return () => cancelAnimationFrame(frame);
  }, [flight, land, rectOf]);

  /* ---------- being alive ---------- */
  useEffect(() => {
    if (reduced) { setMove(null); return; }
    const t0 = window.setTimeout(() => { setMove(null); feel('happy', 1400); }, MOVE_MS.enter);
    let timer = 0;
    const loop = () => {
      timer = window.setTimeout(() => {
        if (!document.hidden && !busy.current && !flying.current && Date.now() - lastActive.current < SLEEP_AFTER_MS) play(IDLE_MOVES[Math.floor(Math.random() * IDLE_MOVES.length)]!);
        loop();
      }, 5000 + Math.random() * 4000);
    };
    loop();
    return () => { clearTimeout(t0); clearTimeout(timer); };
  }, [play, feel, reduced, lastActive]);

  useEffect(() => {
    let asleep = false;
    const check = window.setInterval(() => {
      if (!asleep && Date.now() - lastActive.current >= SLEEP_AFTER_MS) { asleep = true; setMood((m) => (m === 'calm' ? 'sleepy' : m)); }
    }, 2000);
    const wake = () => {
      lastActive.current = Date.now();
      if (asleep) { asleep = false; setMood('surprised'); play('hop', () => feel('happy', 1500)); }
    };
    window.addEventListener('pointermove', wake, { passive: true });
    window.addEventListener('keydown', wake);
    window.addEventListener('scroll', wake, { passive: true });
    return () => { clearInterval(check); window.removeEventListener('pointermove', wake); window.removeEventListener('keydown', wake); window.removeEventListener('scroll', wake); };
  }, [play, feel, lastActive]);

  useEffect(() => {
    const onSent = () => { feel('happy', 3200); play('dance'); celebrateAt(figure.current); say(SENT[lang], 3200); };
    window.addEventListener(LEAD_SENT_EVENT, onSent);
    return () => window.removeEventListener(LEAD_SENT_EVENT, onSent);
  }, [lang, feel, play, say]);

  useEffect(() => {
    if (!chatAction) return;
    lastActive.current = Date.now();
    if (chatAction === 'jump') { feel('happy', 1800); play('jump', onActionDone); }
    else if (chatAction === 'wave') { feel('happy', 1200); play('wiggle', onActionDone); }
    else { feel('talk', 1600); play('nod', onActionDone); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatAction]);

  const poke = () => {
    lastActive.current = Date.now();
    feel('happy', 1800);
    play(Math.random() < 0.5 ? 'jump' : 'spin');
    const id = Date.now();
    setBursts((b) => [...b, id]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1000);
    say(pose !== 'none' && Math.random() < 0.5 ? POSE_LINE[pose][lang] : LINES[lang][Math.floor(Math.random() * LINES[lang].length)]!);
  };

  const asleep = mood === 'sleepy' && !flight;
  const where = flight ? 'fly' : place === 'dock' ? 'dock' : 'spot';
  const auvie = (
    <div ref={figure} key={where} className={`auvie-figure auvie-figure--${where}${asleep ? ' is-asleep' : ''}${blink ? ' is-blinking' : ''}`}>
      {bubble && !flight && <p className="auvie-buddy__bubble" role="status">{bubble}</p>}
      {asleep && <span className="auvie-buddy__zzz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></span>}
      <button type="button" className="auvie-figure__stage" onClick={poke} onMouseEnter={() => { if (mood === 'calm') feel('surprised', 700); }} aria-label={es ? 'Saludar a Auvie' : 'Say hi to Auvie'}>
        <span className="auvie-buddy__lean">
          <span className={`auvie-buddy__body${move ? ` is-${move}` : ''}`}>
            <AuvieFace mood={flight ? 'happy' : mood} pose={pose} uid="auvie" />
          </span>
        </span>
        <span className="auvie-buddy__shadow" aria-hidden="true" />
        {bursts.map((id) => (
          <span key={id} className="auvie-buddy__burst" aria-hidden="true">
            {['❤', '✦', '❤', '✦', '★', '❤'].map((c, i) => <i key={i} style={{ ['--i' as string]: i } as React.CSSProperties}>{c}</i>)}
          </span>
        ))}
      </button>
    </div>
  );

  return (
    <>
      {!noChat && (
        <aside className="auvie-buddy" data-chat-open={chatOpen} aria-label={es ? 'Auvie, asistente' : 'Auvie assistant'}>
          <div ref={dock} className="auvie-buddy__dock">{where === 'dock' && auvie}</div>
          {!chatOpen && (
            <button type="button" className="auvie-buddy__chat" onClick={onChat} aria-label={es ? 'Abrir chat con Auvie' : 'Open chat with Auvie'}>
              <MessageCircle size={15} aria-hidden="true" /> Chat
            </button>
          )}
        </aside>
      )}
      {where === 'fly' && createPortal(auvie, document.body)}
      {where === 'spot' && place instanceof HTMLElement && createPortal(auvie, place)}
    </>
  );
}
