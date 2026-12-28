import { motion } from 'motion/react';
import { ADDONS, TIERS as SPILO, TOP } from '../pages/Home';
import { Backdrop, boot, Page, Rise, Up, wait } from './base';

/* Packages come from the front page of John's own site, except Website Plus: $1,550 here (John, 2026-12-28).
   spilo.xyz and its Stripe link still say $950 for it. */
const TIERS = SPILO.map((t) => (t.name === 'Website Plus' ? { ...t, price: '$1,550' } : t));
const id = (n: string) => n.toLowerCase().replace(/ /g, '-');
const PAY = [
  ['When do I pay?', 'After you approve the finished site, right before it goes live. The mockup is free.'],
  ['Do I have to pay every month?', 'Not for the Website package. Without the plan you pay only for your domain, about $20 a year, and $20 to $50 when you want a change.'],
  ['How do I pay?', 'By card, through Stripe’s secure checkout. We never see or store your card number.'],
];

boot(
  <Page>
    <section className="top-band">
      <Backdrop />
      <Rise as="h1" delay={200 + wait}>Pricing</Rise>
      <motion.nav className="glance" aria-label="Packages" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + wait / 1000, duration: 0.8 }}>
        {TIERS.map((t) => <a key={t.name} href={`#${id(t.name)}`}><span>{t.name}</span><b>{t.price}</b></a>)}
        <a href={`#${id(TOP.name)}`}><span>{TOP.name}</span><b>Inquire</b></a>
      </motion.nav>
    </section>
    <section className="plans">
      {TIERS.map((t) => (
        <article className="plan" id={id(t.name)} key={t.name}>
          <div><p>{t.who}</p><h2>{t.name}</h2><p className="amt">{t.price}</p><p>{t.per}</p></div>
          <div>{t.lead && <h3>{t.lead}</h3>}<ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>{t.note && <p>{t.note}</p>}<a className="btn" href="#contact">{t.ask ? 'Get started' : 'Get my free mockup'}</a></div>
        </article>
      ))}
      <article className="plan top" id={id(TOP.name)}>
        <div><p>Your whole online presence, run for you</p><h2>{TOP.name}</h2><p className="amt">Inquire</p><p>priced for each business</p></div>
        <div><h3>Everything in Website Plus, plus:</h3><ul>{TOP.items.map((i) => <li key={i}>{i}</li>)}</ul><a className="btn" href="#contact">Inquire</a></div>
      </article>
    </section>
    <section className="addons">
      <div><Rise>Add-ons</Rise><p>Sold to anyone, with or without a package.</p></div>
      <ul>{ADDONS.map((a, i) => <li key={a.name}><Up delay={(i % 2) * 0.06}><span>{a.name}{a.note && <small>{a.note}</small>}</span><b>{a.price}</b></Up></li>)}</ul>
    </section>
    <section className="pay"><Rise>How paying works</Rise><dl>{PAY.map(([q, a]) => <Up key={q}><dt>{q}</dt><dd>{a}</dd></Up>)}</dl></section>
  </Page>,
);
