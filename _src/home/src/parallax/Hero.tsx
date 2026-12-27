import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { animate, createTimeline, stagger, svg } from 'animejs';
import { Backdrop, calm, Rise, wait } from './base';

/* Layout from the picture John emailed himself on 2026-12-27 ("How Spilo.xyz should look"): pill menu, three small
   links, centered two-line headline, two buttons, round stickers, three fanned cards, then a fade to the light section.
   The cards state real terms only: nothing on them is an invented statistic. */
const PARTS = ['Design', 'Wording', 'Photos', 'Phone layout', 'Your domain'];

function Card({ side, y, children }: { side: 'left' | 'mid' | 'right'; y: MotionValue<number>; children: ReactNode }) {
  const tilt = { left: -5, mid: 0, right: 5 }[side];
  return (
    <motion.div className={`card-y ${side}`} style={calm ? undefined : { y }}>
      <motion.div className="card" initial={calm ? false : { y: 190, rotate: tilt * 3, opacity: 0 }} animate={{ y: 0, rotate: tilt, opacity: 1 }}
        whileHover={{ rotate: 0, y: -12 }} transition={{ type: 'spring', stiffness: 110, damping: 17, delay: 0 }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const near = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const far = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const text = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const drop = useTransform(scrollYProgress, [0, 1], [0, 260]);

  useEffect(() => {
    if (calm) return;
    const el = ref.current!, q = (s: string) => el.querySelectorAll<HTMLElement>(s);
    const tl = createTimeline({ defaults: { ease: 'outExpo' }, delay: wait + 700 })
      .add(q('.sticker'), { scale: [0, 1], rotate: [-160, 0], duration: 1100, delay: stagger(140), ease: 'outBack(1.6)' }, 0)
      .add(q('.fill'), { scaleX: [0, 1], duration: 1500, delay: stagger(130) }, 300)
      .add(q('.ok'), { opacity: [0, 1], scale: [0, 1], duration: 450, delay: stagger(130), ease: 'outBack(2)' }, 1250)
      .add(svg.createDrawable(el.querySelectorAll<SVGPathElement>('.arc')), { draw: ['0 0', '0 1'], duration: 1900, ease: 'inOutQuart' }, 300)
      .add(svg.createDrawable(el.querySelectorAll<SVGPathElement>('.line')), { draw: ['0 0', '0 1'], duration: 1900, ease: 'inOutQuad' }, 500)
      .add(q('.end'), { opacity: [0, 1], duration: 400 }, 2200);
    const sway = animate(q('.sticker b'), { rotate: [-14, -4], duration: 2600, loop: true, alternate: true, ease: 'inOutSine' });
    return () => { tl.revert(); sway.revert(); };
  }, []);

  const enter = (delay: number) => ({ initial: calm ? false as const : { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay: delay + wait / 1000, duration: 0.8 } });
  return (
    <section className="hero" ref={ref}>
      <Backdrop />
      <motion.div className="sticker s-big" aria-hidden="true" style={calm ? undefined : { y: drop }}><b>Free<br />mockup</b></motion.div>
      <motion.div className="sticker s-small" aria-hidden="true" style={calm ? undefined : { y: far }}><svg viewBox="0 0 24 24"><path d="M12 2c1 6.500 3.500 9 10 10-6.500 1-9 3.500-10 10-1-6.500-3.500-9-10-10 6.500-1 9-3.500 10-10z" /></svg></motion.div>
      <motion.div className="hero-text" style={calm ? undefined : { y: text }}>
        <motion.nav className="trio" aria-label="On this site" {...enter(0.15)}><a href="#how">How it works</a><a href="/together/pricing/">Pricing</a><a href="/together/about/">About us</a></motion.nav>
        <Rise as="h1" delay={250 + wait}>See your website before you pay for it.</Rise>
        <motion.p {...enter(0.75)}>We build a working mockup of your new site, free.<br /> You pay once you’ve approved the finished thing.</motion.p>
        <motion.div className="pair" {...enter(0.9)}><a className="btn" href="#contact">Get my free mockup</a><a className="btn line" href="#how">How it works</a></motion.div>
      </motion.div>
      <div className="fan">
        <Card side="left" y={far}>
          <h2>Your mockup</h2>
          <ul>{PARTS.map((p) => <li key={p}><span>{p}</span><i><i className="fill" /></i><b className="ok" aria-hidden="true">✓</b></li>)}</ul>
        </Card>
        <Card side="mid" y={near}>
          <h2>You’ve paid</h2>
          <div className="gauge"><svg viewBox="0 0 200 112" aria-hidden="true"><path d="M14 104a86 86 0 0 1 172 0" /><path className="arc" d="M14 104a86 86 0 0 1 172 0" /></svg><strong>$0</strong></div>
          <p>until you approve the site</p>
        </Card>
        <Card side="right" y={far}>
          <h2>What you pay <span>$950 once</span></h2>
          <svg className="steps" viewBox="0 0 300 128" aria-hidden="true"><path className="grid-l" d="M0 20h300M0 60h300M0 100h300" /><path className="line" d="M6 100H206L236 20H294" /><circle className="end" cx="294" cy="20" r="6" /></svg>
          <p className="axis"><span>Mockup</span><span>Changes</span><span>Approved</span></p>
        </Card>
      </div>
    </section>
  );
}
