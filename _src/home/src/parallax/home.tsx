import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { createTimeline } from 'animejs';
import { boot, calm, Page, PEOPLE, Rise, Up } from './base';
import Hero from './Hero';
import BuildScene from './BuildScene';

/** Loops a small anime.js timeline while the tile is on screen. */
function useLoop(build: (el: HTMLElement) => ReturnType<typeof createTimeline>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (calm) return;
    const el = ref.current!;
    const tl = build(el);
    tl.pause();
    const watch = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.4 });
    watch.observe(el);
    return () => { watch.disconnect(); tl.revert(); };
  }, []);
  return ref;
}

function Tiles() {
  const chat = useLoop((el) => createTimeline({ loop: true, loopDelay: 2600, defaults: { duration: 600, ease: 'outBack(1.4)' } })
    .add(el.querySelectorAll('.say')[0], { opacity: [0, 1], scale: [0.7, 1] })
    .add(el.querySelectorAll('.say')[1], { opacity: [0, 1], scale: [0.7, 1] }, 1400));
  const phone = useLoop((el) => createTimeline({ loop: true, alternate: true, loopDelay: 1100, defaults: { duration: 1300, ease: 'inOutQuart' } })
    .add(el.querySelector('.device')!, { width: ['78%', '26%'] }));
  const url = useLoop((el) => createTimeline({ loop: true, loopDelay: 2200 })
    .add(el.querySelector('.typed')!, { width: ['0ch', '16ch'], duration: 1700, ease: 'steps(16)' }));
  return (
    <section className="tiles">
      <Rise>Yours from day one</Rise>
      <div className="grid">
        <Up className="tile wide navy"><div className="art" ref={url}><span className="addr"><b className="typed">yourbusiness.com</b><i /></span></div><h3>Your name on the domain</h3><p>It’s registered to you, not us. If you ever leave, the site and the address go with you.</p></Up>
        <Up className="tile coral" delay={0.08}><div className="art huge">0</div><h3>Contracts</h3><p>Stay because it’s working, or don’t.</p></Up>
        <Up className="tile white"><div className="art" ref={chat}><span className="say">We’re closed Monday.</span><span className="say mine">Done. It’s on the site.</span></div><h3>Changes without the hassle</h3><p>Tell us what’s new. Updates are usually done the same or next business day.</p></Up>
        <Up className="tile wide navy" delay={0.08}><div className="art" ref={phone}><span className="device"><i /><i /><i /></span></div><h3>Built for phones</h3><p>Most people will find you on one, so that’s where we start.</p></Up>
      </div>
    </section>
  );
}

function Us() {
  return (
    <section className="us">
      <div className="us-head"><Rise>Two people. No call center.</Rise><Up><p>One of us designs your site, builds it and picks up when you call.</p><a className="more" href="/together/about/">More about us</a></Up></div>
      <div className="faces">
        {PEOPLE.map((p, i) => (
          <Up key={p.name} delay={i * 0.1} className="face">
            <motion.img src={p.photo} alt={p.name} width="480" height="600" loading="lazy" whileHover={{ scale: 1.05 }} transition={{ duration: 0.6 }} />
            <div><h3>{p.name}</h3><a href={`tel:${p.tel}`}>{p.phone}</a></div>
          </Up>
        ))}
      </div>
    </section>
  );
}

const FAQ = [
  ['Do I pay anything up front?', 'No. The mockup is free, and nothing is due until you’ve approved the finished site.'],
  ['What if I don’t like the mockup?', 'Tell us what to change and we’ll change it. If it still isn’t for you, you walk away and owe nothing.'],
  ['What do you need from me to start?', 'Your business name and your current website, if you have one. We build the mockup from what’s already public: your hours, services and photos.'],
  ['I already have a website. Can you replace it?', 'Yes. You keep your domain, so your web address stays the same. The new site takes the old one’s place once you’ve approved it.'],
  ['Will my site show up on Google?', 'Every site comes with the basics Google looks for: clear page titles, your business details, and pages that work well on phones. We don’t promise a ranking, because no one honestly can.'],
];
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq">
      <Rise>Good questions</Rise>
      <div>
        {FAQ.map(([q, a], i) => (
          <div className="qa" key={q}>
            <h3><button aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<motion.span aria-hidden="true" animate={{ rotate: open === i ? 45 : 0 }}>+</motion.span></button></h3>
            <AnimatePresence initial={false}>{open === i && <motion.div id={`a${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}><p>{a}</p></motion.div>}</AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

boot(<Page><Hero /><Tiles /><BuildScene /><Us /><Faq /></Page>);
