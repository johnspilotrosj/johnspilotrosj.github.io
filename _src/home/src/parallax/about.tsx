import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Backdrop, boot, calm, Page, PEOPLE, Rise, Up, wait } from './base';

/* Facts come from John's and Ethan's own sites; Ethan's running, skiing and helping people are from John (2026-12-28). */
const BIO = [
  ['John has spent years building websites and running digital marketing, so the design, the wording and how you show up on Google get handled together.',
    'Outside of web design, John is a Muay Thai fighter, an EMT and a student pilot. The ring taught discipline, EMT work taught staying calm when things go sideways, and flight training taught running the checklist every single time.'],
  ['Ethan lives in McCall and runs a mobile car detailing business here, so the owner’s side of this is familiar ground: the phone, the bookings, and how much depends on people finding you online.',
    'Ethan designed and built that business’s website to do one job, get people to book.',
    'Outside of work, Ethan runs and skis, and is passionate about helping people.'],
];
const POINTS = [
  ['We answer', 'Call or text and you get one of us. Updates are usually done the same or next business day.'],
  ['We’re straight with you', 'If one page is all you need, we’ll say so.'],
  ['You own it', 'No contract, ever. Your site and your domain stay in your name.'],
];

function Person({ i }: { i: number }) {
  const p = PEOPLE[i], ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return (
    <section className={i ? 'person flip' : 'person'} ref={ref}>
      <div className="shot"><motion.img src={p.photo} alt={p.name} width="480" height="600" style={calm ? undefined : { y, scale: 1.13 }} /></div>
      <div><Rise>{p.name}</Rise><Up>{BIO[i].map((t) => <p key={t}>{t}</p>)}<a className="more" href={`tel:${p.tel}`}>Call or text {p.phone}</a></Up></div>
    </section>
  );
}

boot(
  <Page>
    <section className="top-band about"><Backdrop /><Rise as="h1" delay={200 + wait}>The two of us</Rise><motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + wait / 1000, duration: 0.8 }}>Parallax is John Spilotros and Ethan Gardner, web designers in McCall, Idaho.</motion.p></section>
    <Person i={0} />
    <Person i={1} />
    <section className="points">{POINTS.map(([h, b], i) => <Up key={h} delay={i * 0.08}><h2>{h}</h2><p>{b}</p></Up>)}</section>
  </Page>,
);
