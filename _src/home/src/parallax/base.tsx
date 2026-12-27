/* Shared by the three Parallax pages: boot, smooth scroll, animated logo, nav, contact, footer.
   Tools (John's list): Lenis = scrolling, anime.js = logo and headline, Motion = reveals and menus,
   ShaderGradient = hero background, basement.studio's scrollytelling = the pinned build scene. */
import { Component, lazy, StrictMode, Suspense, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { animate, createAnimatable, createTimeline, splitText, stagger } from 'animejs';
import Lenis from 'lenis';
import '@fontsource-variable/archivo/standard.css';
import './parallax.css';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const PEOPLE = [
  { name: 'John Spilotros', first: 'John', photo: '/together/img/john.jpg', phone: '(208) 329-6798', tel: '+12083296798' },
  { name: 'Ethan Gardner', first: 'Ethan', photo: '/together/img/ethan.jpg', phone: '(208) 315-1420', tel: '+12083151420' },
];
const HOME = '/together/';
const LINKS = [
  { label: 'Home', href: HOME },
  { label: 'How it works', href: `${HOME}#how` },
  { label: 'Pricing', href: `${HOME}pricing/` },
  { label: 'About', href: `${HOME}about/` },
];

export function boot(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(<StrictMode><MotionConfig reducedMotion="user">{page}</MotionConfig></StrictMode>);
}

/* The mark is three stacked sheets at three depths. They slide in at different speeds, and after that they keep
   shifting with the pointer, near ones more than far ones: that is parallax. */
const DEPTH = [0.6, 1.8, 3.2];
const mark = (el: HTMLElement) => [...el.querySelectorAll<SVGElement>('.lg-d')];
const letters = (el: HTMLElement) => el.querySelectorAll<HTMLElement>('.lg-l');
const assemble = (el: HTMLElement) => {
  const tl = createTimeline({ defaults: { ease: 'outExpo' } });
  mark(el).forEach((d, i) => tl.add(d, { translateX: [[-50, 60, 0][i], 0], translateY: [[0, 0, -46][i], 0], opacity: [0, 1], duration: [1000, 1100, 1200][i] }, i * 110));
  return tl.add(letters(el), { translateY: ['115%', '0%'], duration: 750, delay: stagger(38) }, 420);
};

export function Logo({ big = false, still = false }: { big?: boolean; still?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = root.current!;
    if (calm || still) return;
    let played = false;
    const watch = new IntersectionObserver(([e]) => { if (e.isIntersecting && !played) { played = true; watch.disconnect(); if (big || !opening) assemble(el); } }, { threshold: 0.3 });
    watch.observe(el);
    const near = [...el.querySelectorAll<SVGElement>('.lg-near')].map((g) => createAnimatable(g, { x: 500, ease: 'out(3)' }));
    const look = (e: PointerEvent) => near.forEach((g, i) => g.x((e.clientX / innerWidth - 0.5) * 2 * DEPTH[i]));
    addEventListener('pointermove', look, { passive: true });
    return () => { watch.disconnect(); removeEventListener('pointermove', look); };
  }, [big, still]);
  return (
    <span ref={root} className={big ? 'logo logo-big' : 'logo'} aria-hidden="true">
      <svg viewBox="0 0 46 44">
        <g className="lg-near"><path className="lg-d" d="M4 29.500 23 39.500 42 29.500" /></g>
        <g className="lg-near"><path className="lg-d" d="M4 20.500 23 30.500 42 20.500" /></g>
        <g className="lg-near"><path className="lg-d lg-top" d="M23 3.500 42 13 23 22.500 4 13z" /></g>
      </svg>
      <span className="lg-word">{'PARALLAX'.split('').map((c, i) => <span className="lg-m" key={i}><span className="lg-l">{c}</span></span>)}</span>
    </span>
  );
}

/* Opening: the first page someone lands on starts with the logo building itself full screen, then it
   flies up into the menu bar. Once per visit; never blocks a tap, and skipped for reduced motion. */
const seen = () => { try { return !!sessionStorage.getItem('parallax-open'); } catch { return true; } };
export const opening = !calm && !location.hash && !seen();
export const wait = opening ? 1900 : 0;
function Opening() {
  const [on, setOn] = useState(opening);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!opening) return;
    const el = ref.current!, logo = el.querySelector<HTMLElement>('.logo')!;
    const target = document.querySelector<HTMLElement>('.nav .logo')!;
    const end = () => { target.style.opacity = ''; setOn(false); };
    target.style.opacity = '0';
    const tl = assemble(logo);
    const fly = setTimeout(() => {
      const a = logo.getBoundingClientRect(), b = target.getBoundingClientRect();
      animate(logo, { x: b.left - a.left, y: b.top - a.top, scale: b.width / a.width, duration: 850, ease: 'inOutQuart' });
      animate(el.firstElementChild!, { opacity: 0, duration: 700, delay: 250, ease: 'linear' });
    }, 1450);
    const stop = setTimeout(() => { try { sessionStorage.setItem('parallax-open', '1'); } catch { /* private mode */ } end(); }, 2330);
    return () => { clearTimeout(fly); clearTimeout(stop); tl.revert(); target.style.opacity = ''; };
  }, []);
  return on ? <div className="opening" ref={ref} aria-hidden="true"><i /><Logo big still /></div> : null;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const here = location.pathname;
  return (
    <header className="nav">
      <a href={HOME} aria-label="Parallax Web Design, home"><Logo /></a>
      <nav className="pill" aria-label="Main">{LINKS.map((l) => <a key={l.href} href={l.href} aria-current={here === l.href ? 'page' : undefined}>{l.label}</a>)}</nav>
      <a className="btn line" href="#contact">Free mockup</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" className="menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            {LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Words of a heading rise out of a mask, once, when it comes into view (anime.js splitText). */
export function Rise({ as: Tag = 'h2', className, children, delay = 0 }: { as?: 'h1' | 'h2' | 'p'; className?: string; children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (calm) return;
    let split: ReturnType<typeof splitText> | undefined;
    let gone = false;
    el.style.opacity = '0';
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      watch.disconnect();
      document.fonts.ready.then(() => {
        if (gone) return;
        split = splitText(el, { words: { wrap: 'clip' } });
        el.style.opacity = '1';
        animate(split.words, { translateY: ['110%', '0%'], duration: 950, delay: stagger(55, { start: delay }), ease: 'outExpo' });
      });
    }, { threshold: 0.2 });
    watch.observe(el);
    return () => { gone = true; watch.disconnect(); split?.revert(); el.style.opacity = '1'; };
  }, [delay]);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

export function Up({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

/* The moving background. Loaded after the page is up, skipped for reduced motion or without WebGL;
   the CSS gradient behind it is what shows until then (or instead). */
const Shader = lazy(() => import('./Shader'));
class Quiet extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  render() { return this.state.bad ? null : this.props.children; }
}
export function Backdrop() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (calm) return;
    const ok = !!document.createElement('canvas').getContext('webgl2');
    const t = setTimeout(() => setOn(ok), 250);
    return () => clearTimeout(t);
  }, []);
  return <div className="backdrop" aria-hidden="true">{on && <Quiet><Suspense fallback={null}><motion.div className="backdrop-in" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 0.3 }}><Shader /></motion.div></Suspense></Quiet>}</div>;
}

/* Every message goes to each form listed here. First: John's Formspree form (the one spilo.xyz uses).
   Add Ethan's own form address as the second line. It counts as sent if at least one of them took it. */
const ENDPOINTS = ['https://formspree.io/f/mvzjjkjb'];
const STATUS = { idle: 'No cost and no obligation.', sending: 'Sending…', sent: 'Thanks, got it. We’ll get back to you by email soon.', error: 'That didn’t send. Please try again, or call or text us.' };
function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    const form = e.currentTarget;
    setState('sending');
    try {
      const body = new FormData(form);
      await Promise.any(ENDPOINTS.map(async (url) => {
        const res = await fetch(url, { method: 'POST', body, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
      }));
      form.reset();
      setState('sent');
    } catch { setState('error'); }
  };
  return (
    <section className="contact" id="contact">
      <div>
        <Rise>Want to see yours?</Rise>
        <p>Tell us about your business and we’ll build a mockup you can click through, free.</p>
        <ul className="reach">{PEOPLE.map((p) => <li key={p.name}><img src={p.photo} alt="" width="56" height="56" loading="lazy" /><span>{p.name}<a href={`tel:${p.tel}`}>{p.phone}</a></span></li>)}</ul>
      </div>
      <Up>
        <form action={ENDPOINTS[0]} method="POST" onSubmit={submit}>
          <input type="hidden" name="_subject" value="Parallax website inquiry" />
          <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Business name<input name="business" autoComplete="organization" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Anything we should know? (optional)<textarea name="message" rows={3} /></label>
          <button className="btn" type="submit" disabled={state === 'sending'}>Get my free mockup</button>
          <p role="status">{STATUS[state]}</p>
        </form>
      </Up>
    </section>
  );
}

export function Page({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (calm) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -90 }, lerp: 0.11 });
    return () => lenis.destroy();
  }, []);
  /* The page is drawn by script, so jump to a #section from another page once it exists. */
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }), 60);
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <Opening />
      <main id="main">{children}</main>
      <Contact />
      <footer>
        <Logo big />
        <div><p>Parallax Web Design, McCall, Idaho</p><nav aria-label="Footer">{LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav></div>
      </footer>
    </>
  );
}
