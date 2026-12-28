import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { createTimeline, stagger, svg } from 'animejs';
import { calm, Rise, wait } from './base';

/* Text left, one straight panel right (John, 2026-12-28: fix what the unslop audit flagged, so no glow, tilt or
   stickers). The panel states real terms only: nothing on it is an invented statistic. */
const PARTS = ['Design', 'Wording', 'Photos', 'Phone layout', 'Your domain'];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (calm) return;
    const el = ref.current!;
    const tl = createTimeline({ defaults: { ease: 'outExpo' }, delay: wait + 500 })
      .add(el.querySelectorAll('.ok'), { opacity: [0, 1], duration: 400, delay: stagger(60) }, 0)
      .add(svg.createDrawable(el.querySelectorAll<SVGPathElement>('.line')), { draw: ['0 0', '0 1'], duration: 1100, ease: 'inOutQuad' }, 200)
      .add(el.querySelectorAll('.end'), { opacity: [0, 1], duration: 300 }, 1200);
    return () => { tl.revert(); };
  }, []);

  const enter = (delay: number) => ({ initial: calm ? false as const : { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: delay + wait / 1000, duration: 0.5, ease: EASE } });
  return (
    <section className="hero">
      <div className="hero-text">
        <Rise as="h1" delay={100 + wait}>See your website before you pay for it</Rise>
        <motion.p {...enter(0.3)}>We build a working mockup of your new site, free. You pay once you’ve approved the finished thing.</motion.p>
        <motion.div className="pair" {...enter(0.36)}><a className="btn" href="#contact">Get my free mockup</a><a className="btn line" href="#how">How it works</a></motion.div>
      </div>
      <motion.div className="panel" ref={ref} {...enter(0.42)}>
        <div className="p-list">
          <h2>Your mockup</h2>
          <ul>{PARTS.map((p) => <li key={p}><span>{p}</span><svg className="ok" viewBox="0 0 18 18" aria-hidden="true"><path d="M3.500 9.500 7.500 13.500 14.500 5" /></svg></li>)}</ul>
        </div>
        <div className="p-zero"><h2>Your site, finished</h2><strong>$0</strong><p>paid until you approve it</p></div>
        <div className="p-price">
          <h2>Website package <span>$950 once</span></h2>
          <svg className="steps" viewBox="0 0 300 116" aria-hidden="true"><path className="grid-l" d="M0 16h300M0 56h300M0 96h300" /><path className="line" d="M4 96H206L236 16H294" /><circle className="end" cx="294" cy="16" r="6" /></svg>
          <p className="axis"><span>Mockup</span><span>Changes</span><span>Approved</span></p>
        </div>
      </motion.div>
    </section>
  );
}
