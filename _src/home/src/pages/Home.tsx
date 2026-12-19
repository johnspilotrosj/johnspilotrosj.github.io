import { motion } from 'motion/react';
import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Reveal from '../ui/Reveal';
import ContactForm from '../ui/ContactForm';
import SiteCard, { Frame } from '../ui/SiteCard';
import Droop from '../ui/Droop';
import { SITES } from '../sites';

const STEPS = [
  { n: '01', title: 'I build you a free mockup', body: 'A working version of your new site, made from your real details: hours, menu, services, photos. It costs nothing to look.' },
  { n: '02', title: 'You tell me what to change', body: 'Colors, wording, photos, pages. We go back and forth until it feels like yours.' },
  { n: '03', title: 'You approve, then you pay', body: '$950, one time, and only after you have said the finished site is right.' },
  { n: '04', title: 'It goes live on your domain', body: 'In your name, not mine, with no contract. I can keep it updated for you, or you can pay per change.' },
];

const PLANS = [
  {
    name: 'Website', price: '$950', per: 'one time', note: 'Paid only after you approve the finished site.',
    items: ['Up to 5 pages', 'Built for phones first', 'Contact form, map and hours', 'Search basics: page titles and Google-ready business info'],
  },
  {
    name: 'Monthly plan', price: '$100', per: 'a month', note: 'Or $1,000 a year, paid up front. Optional.', star: true,
    items: ['Hosting and security certificate', 'Domain renewal handled', 'Unlimited updates: hours, menus, events, photos, prices, usually same or next business day', 'Your Google Business Profile kept current', 'No contract, cancel anytime'],
  },
  {
    name: 'No monthly fee', price: '$0', per: 'a month', note: 'You only pay for your domain, about $20 a year, in your name.',
    items: ['I keep the site online at no charge', 'Changes when you need them: $20 to $50 each, by size', 'Quick ones like hours or a price: $20 to $25', 'Bigger ones like a new section: about $50'],
  },
];

function Hero() {
  const [a, b, c] = SITES;
  return (
    <section className="on-forest wash hero-glow">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-14 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
        <div>
          <p className="eyebrow rise">Web design · Idaho</p>
          <h1 className="display rise mt-5 text-[clamp(2.9rem,7.4vw,5.6rem)]" style={{ animationDelay: '60ms' }}>Websites for <span className="text-lilac">Idaho</span> businesses<span className="text-violet">.</span></h1>
          <div className="rise" style={{ animationDelay: '130ms' }}>
            <p className="mt-7 max-w-[34rem] text-[19px] leading-relaxed text-mute">
              I'm John Spilotros. I design and build websites for local businesses in Valley County and around Idaho.
              I'll make you a <span className="text-lilac">free mockup</span> first, and you don't pay anything until
              you've <span className="text-lilac">approved the finished site</span>.
            </p>
          </div>
          <div className="rise" style={{ animationDelay: '200ms' }}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-main">Get a free mockup</a>
              <a href="/portal/" className="btn btn-ghost">See my work <span aria-hidden="true">→</span></a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-mute">
              <li><span aria-hidden="true" className="text-lilac">✓</span> No contract</li>
              <li><span aria-hidden="true" className="text-lilac">✓</span> Site and domain in your name</li>
              <li><span aria-hidden="true" className="text-lilac">✓</span> Built for phones</li>
            </ul>
          </div>
        </div>

        {/* Three of the sites, fanned out like windows on a desk. */}
        <div className="relative mx-auto w-full max-w-[36rem] lg:max-w-none" role="group" aria-label="Recent sites">
          <div className="relative aspect-[16/12]">
            {[c, b, a].map((s, i) => (
              <motion.a
                key={s.slug}
                href={s.href}
                className="absolute block w-[78%] focus-visible:outline-offset-4"
                style={{ left: `${i * 11}%`, top: `${i * 14}%`, zIndex: i }}
                initial={{ opacity: 0, y: 30, rotate: (i - 1) * 2.2 }}
                animate={{ opacity: 1, y: 0, rotate: (i - 1) * 2.2 }}
                whileHover={{ y: -8, rotate: 0, zIndex: 5 }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <Frame site={s} eager />
                <span className="sr-only">{s.name}</span>
              </motion.a>
            ))}
          </div>
          <p className="mt-4 text-center text-[13px] text-mute lg:text-right">Concept sites for Idaho businesses · <a href="/portal/" className="underline decoration-violet underline-offset-4 hover:text-chalk">see all</a></p>
        </div>
      </div>
      <Droop />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-md focus:bg-chalk focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
      <Nav />
      {/* isolate: lets the hero's droop sit behind the sections that follow it */}
      <main id="main" className="isolate">
        <Hero />

        <section id="work" className="after-wash mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Recent work</p>
              <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">Sites I've built for <span className="text-violet">Idaho businesses</span></h2>
              <p className="mt-4 max-w-2xl text-mute">Free concept sites, each made for a real local business to try out. Tap one to click around it.</p>
            </div>
            <a href="/portal/" className="btn btn-ghost">All work <span aria-hidden="true">→</span></a>
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {SITES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}><SiteCard site={s} /></Reveal>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">You see it <span className="text-violet">before you pay a cent</span></h2>
          </Reveal>
          <ol className="on-sand mt-12 grid gap-px overflow-hidden rounded-2xl !bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.n} className="bg-ink p-6 md:p-7">
                <Reveal delay={i * 0.06}>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet-fill font-mono text-[13px] font-[600] text-white">{s.n}</span>
                  <h3 className="mt-4 text-[20px] font-[680] leading-snug [font-stretch:108%]">{s.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-mute">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section id="prices" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <Reveal>
            <p className="eyebrow">Prices</p>
            <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">Simple prices, <span className="text-violet">no surprises</span></h2>
            <p className="mt-4 max-w-2xl text-mute">One price for the site, then your choice: a monthly plan where I handle everything, or no monthly fee at all.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06} className="h-full">
                <div className={`flex h-full flex-col rounded-2xl p-7 ${p.star ? 'on-violet shadow-[0_30px_60px_-30px_rgb(91_33_182/0.8)]' : 'on-sand'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[18px] font-[650]">{p.name}</h3>
                    {p.star && <span className="tag">Hands-off</span>}
                  </div>
                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="display text-[3.2rem]">{p.price}</span>
                    <span className="text-mute">{p.per}</span>
                  </p>
                  <p className="mt-2 text-[15px] text-mute">{p.note}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-[15.5px]">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3"><span aria-hidden="true" className="text-violet">✓</span><span>{it}</span></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal><p className="mt-6 text-[15px] text-mute">Online ordering, booking, an online store or more than 5 pages? I'll give you a price up front.</p></Reveal>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <Reveal className="on-sand grid gap-8 rounded-2xl p-7 md:grid-cols-[auto_1fr] md:gap-12 md:p-10">
            <p className="display text-[clamp(2rem,4vw,2.8rem)]">Hi, I'm John<span className="text-violet">.</span></p>
            <div className="space-y-4 text-[17px] leading-relaxed text-mute">
              <p>I build every site myself, start to finish, and I'm the one who answers when you write. I work with local businesses in Valley County and around Idaho.</p>
              <p>Recent concepts include a music store in Sandpoint, a tavern in Grangeville, a saloon in Garden Valley, an accounting office in McCall and a real estate agent on the Camas Prairie.</p>
              <p className="text-chalk">If your website is out of date, hard to use on a phone, or doesn't exist yet, I'd like to help.</p>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 pb-8 pt-16 md:px-8">
          <div className="on-violet rounded-[28px] px-5 py-12 shadow-[0_40px_80px_-40px_rgb(91_33_182/0.75)] md:px-12 md:py-16">
            <Reveal className="text-center">
              <p className="eyebrow">Free mockup</p>
              <h2 className="display mt-3 text-[clamp(2.2rem,5vw,3.6rem)]">Want to see yours?</h2>
              <p className="mx-auto mt-4 max-w-xl">Tell me about your business. If it's a fit, I'll build a mockup you can click through, free.</p>
            </Reveal>
            <Reveal delay={0.08} className="mx-auto mt-10 max-w-3xl"><ContactForm /></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
