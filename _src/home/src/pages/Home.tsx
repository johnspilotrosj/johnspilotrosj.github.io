import { useEffect, useState } from 'react';
import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Reveal from '../ui/Reveal';
import ContactForm from '../ui/ContactForm';
import Droop from '../ui/Droop';
import ProcessTimeline from '../ui/ProcessTimeline';
import { BOOKING, EMAIL, PHONE, PHONE_TEL, PLACE } from '../contact';

/* John approved this wording on 2026-12-19 ("Yes, add it"). Every answer repeats something the page or
   his price sheet already says. "How long does it take?" is left out until he gives the real numbers. */
const FAQ = [
  { q: 'Do I pay anything up front?', a: "No. The mockup is free, and nothing is due until you've approved the finished site. Then it's $950, one time." },
  { q: "What if I don't like the mockup?", a: "Tell me what to change and I'll change it. If it still isn't for you, you walk away and owe nothing." },
  { q: 'What do you need from me to start?', a: "Your business name and your current website, if you have one. I build the mockup from what's already public: your hours, services and photos. After that, you send whatever you want changed." },
  { q: 'Who owns the website and the domain?', a: "You do. The domain is registered in your name, not mine, and there's no contract." },
  { q: 'I already have a website. Can you replace it?', a: "Yes. You keep your domain, so your web address stays the same. The new site takes the old one's place once you've approved it." },
  { q: 'Do I have to pay every month?', a: 'No. With no monthly fee you pay only for your domain, about $20 a year, and $20 to $50 when you want a change. Or for $100 a month I handle hosting, updates and your Google Business Profile.' },
  { q: "How do I get something changed after it's live?", a: 'Email me what you need. Updates are usually done the same or next business day.' },
  { q: 'Will my site show up on Google?', a: "Every site comes with the basics Google looks for: clear page titles, your business details, and pages that work well on phones. I don't promise a ranking, because no one honestly can." },
  { q: 'How do I pay?', a: "By card, through Stripe's secure checkout. I never see or store your card number." },
];

const STEPS = [
  { paid: '$0', title: 'I build you a free mockup', body: 'A working version of your new site, made from your real details: hours, menu, services, photos. It costs nothing to look.' },
  { paid: '$0', title: 'You tell me what to change', body: 'Colors, wording, photos, pages. We go back and forth until it feels like yours.' },
  { paid: '$950', title: 'You approve, then you pay', body: '$950, one time, and only after you have said the finished site is right.' },
  { paid: '$950', title: 'It goes live on your domain', body: 'In your name, not mine, with no contract. I can keep it updated for you, or you can pay per change.' },
];

/* Left to right from cheapest to most expensive (John, 2026-12-19); the custom card, drawn after
   these in the prices section, stays last on the expensive end. */
const PLANS = [
  {
    name: 'No monthly fee', price: '$0', per: 'a month', note: 'You only pay for your domain, about $20 a year, in your name.',
    items: ['I keep the site online at no charge', 'Changes when you need them: $20 to $50 each, by size', 'Quick ones like hours or a price: $20 to $25', 'Bigger ones like a new section: about $50'],
  },
  {
    name: 'Monthly plan', price: '$100', per: 'a month', note: 'Or $1,000 a year, paid up front. Optional.', star: true,
    items: ['Hosting and security certificate', 'Domain renewal handled', 'Unlimited updates: hours, menus, events, photos, prices, usually same or next business day', 'Your Google Business Profile kept current', 'No contract, cancel anytime'],
  },
  {
    name: 'Website', price: '$950', per: 'one time', note: "Paid only after you approve the finished site. If you don't, you owe nothing.",
    items: ['Up to 5 pages', 'Built for phones first', 'Contact form, map and hours', 'Search basics: page titles and Google-ready business info'],
  },
];

/** The person behind the page: face, town, and a way to reach him that is not the form. */
function ReachJohn() {
  return (
    <aside aria-label="Contact John" className="on-sand rounded-2xl p-5 shadow-[0_30px_60px_-35px_rgb(0_0_0/0.6)]">
      <div className="flex items-center gap-4">
        <img src="/assets/about/john-sm.jpg" width="96" height="96" alt="John Spilotros" className="h-16 w-16 flex-none rounded-full object-cover lg:h-20 lg:w-20" />
        <div>
          <p className="text-[17px] font-[650] leading-tight">John Spilotros</p>
          <p className="mt-0.5 text-[14px] text-mute">Web designer · {PLACE}</p>
        </div>
      </div>
      <ul className="mt-4 grid gap-1 text-[16px]">
        <li><a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-11 items-center gap-2 font-[600] underline decoration-violet/40 underline-offset-4">Call or text {PHONE}</a></li>
        <li><a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 font-[600] underline decoration-violet/40 underline-offset-4">{EMAIL}</a></li>
        <li><a href={BOOKING} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 font-[600] underline decoration-violet/40 underline-offset-4">Book a 30-minute call</a></li>
      </ul>
      <p className="mt-2 border-t border-line pt-3 text-[14.5px] text-mute">
        Got an email from me?{' '}
        <a href="/portal/" className="font-[600] text-chalk underline decoration-violet/40 underline-offset-4">Find your mockup <span aria-hidden="true">→</span></a>
      </p>
    </aside>
  );
}

function Hero() {
  /* No client sites on the front page (John, 2026-12-19: "remove the sites that we've made
     from the front page"); they live in the client portal only. */
  return (
    <section className="on-forest wash hero-glow">
      {/* Tight padding on purpose: John asked three times on 2026-12-19 for the green-to-white edge to sit higher. */}
      <div className="mx-auto max-w-6xl px-5 pb-3 pt-10 md:px-8 lg:pt-12">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_21rem] lg:gap-12">
        <div>
          <p className="eyebrow rise">Web design for small businesses</p>
          {/* An introduction first, the offer second (John, 2026-12-19, about the old "See your site
              before you pay" opening: "this should be introductive, not immediately with the pitch"). */}
          <h1 className="display rise mt-5 text-[clamp(2.3rem,5.6vw,4.1rem)]" style={{ animationDelay: '60ms' }}>Hi, I'm John. <span className="block text-lilac">I build websites for small businesses.</span></h1>
          <div className="rise" style={{ animationDelay: '130ms' }}>
            <p className="mt-6 max-w-[46rem] text-[18.5px] leading-relaxed text-mute">
              I design and build every site myself, start to finish, and I'm the one who answers when you write.
              If your website is out of date, hard to use on a phone, or doesn't exist yet, I'd like to help.{' '}
              <a href="/about/" className="whitespace-nowrap text-lilac underline decoration-lilac/40 underline-offset-4 transition-colors hover:text-chalk">More about me</a>
            </p>
          </div>
          <div className="rise" style={{ animationDelay: '200ms' }}>
            <p className="mt-5 max-w-[46rem] border-l-2 border-lilac/50 pl-4 text-[18.5px] leading-relaxed text-mute">
              <span className="font-[650] text-chalk">See your site before you pay.</span>{' '}
              I'll make you a <span className="text-lilac">free mockup</span> first, and you don't pay anything until
              you've <span className="text-lilac">approved the finished site</span>.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-main">Get my free mockup</a>
              <a href="/portal/" className="btn btn-ghost">See my work <span aria-hidden="true">→</span></a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-mute">
              <li><span aria-hidden="true" className="text-lilac">✓</span> No contract</li>
              <li><span aria-hidden="true" className="text-lilac">✓</span> Site and domain in your name</li>
              <li><span aria-hidden="true" className="text-lilac">✓</span> Built for phones</li>
            </ul>
          </div>
        </div>
        <div className="rise lg:pb-1" style={{ animationDelay: '260ms' }}><ReachJohn /></div>
        </div>
      </div>
      <Droop />
    </section>
  );
}

const CUSTOM = [
  'Online store or online ordering',
  'Booking and scheduling',
  'As many pages as you need',
  'More than one location',
  'Custom features built for how you work',
];

/* The packages and add-ons, laid out the way John first saw them in chat on 2026-12-23 and called
   "pretty good". His rulings that day, in order: reels and social media get no price, inquiry only;
   then, after every other service also went up without a price, "NOT EVERYTHING IS TO INQUIRE ...
   only the top tier sht sould be inquiry" and "keep it the way you initially presented it to me".
   So: four tiers and the add-on list keep the prices from that first list, and ONLY the top tier
   (Full Presence, the one with reels and social media) shows no number and says to inquire.
   `ask` labels the inquiry John receives; `about` is how the contact heading names it. */
const TIERS = [
  {
    name: 'Get Found', who: 'No website needed', price: '$250', per: 'setup, then $50 a month', ask: 'Get Found', about: 'Get Found',
    lead: '', items: ['Google Business Profile set up or cleaned up', 'Review QR card and link', 'Professional email at your business name'],
  },
  {
    name: 'Website', who: 'Where most businesses start', price: '$950', per: 'one time, plus $100 a month or $1,000 a year', ask: '', about: '',
    lead: '', items: ['Your site, built and live', 'Hosting', 'Your Google Business Profile kept current'],
  },
  {
    name: 'Website Plus', who: 'For more calls from your site', price: '$950', per: 'one time, plus $200 a month', ask: 'Website Plus', about: 'Website Plus',
    lead: 'Everything in Website, plus:', items: ['Review QR card and link', 'Professional email', 'Booking or quote form', 'Monthly local search report'],
  },
];

const TOP = {
  name: 'Full Presence', ask: 'Full Presence', about: 'Full Presence',
  items: ['A photo and video day up front', '4 reels a month', 'Social media posting'],
};

const ADDONS = [
  { name: 'Site audit', price: '$99', note: 'Credited toward a build if you buy one.' },
  { name: 'Care for a site you already have', price: '$75 a month', note: 'Hosting, fixes and updates.' },
  { name: 'Photo and video day', price: '$300', note: 'One time.' },
  { name: 'Missed-call text-back', price: '$75 a month', note: "A text goes to the caller when you can't pick up." },
  { name: 'Google Ads management', price: '$250 a month', note: 'Plus your ad spend.' },
  { name: 'Branding refresh', price: '$300', note: 'Logo, cards and signage design.' },
  { name: 'Extra reels', price: '$100 each', note: '' },
];

const ABOUT: Record<string, string> = { 'Get Found': 'Get Found', 'Website Plus': 'Website Plus', 'Full Presence': 'Full Presence', 'Add-ons': 'an add-on' };

export default function Home() {
  /* Which service the visitor asked about, set by a card's Inquire button. Every other link to the
     form (hero, nav, custom build) clears it, so the form goes back to the free mockup. Starts
     empty, so the built HTML and the browser agree. */
  const [ask, setAsk] = useState('');
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href$="#contact"]') as HTMLAnchorElement | null;
      if (a) setAsk(a.dataset.ask ?? '');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-md focus:bg-chalk focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
      <Nav />
      {/* isolate: lets the hero's droop sit behind the sections that follow it */}
      <main id="main" className="isolate">
        <Hero />

        <section id="how" className="after-wash mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">How it goes, and <span className="text-violet">when you pay</span></h2>
          </Reveal>
          <ProcessTimeline steps={STEPS} />
        </section>

        <section id="prices" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <Reveal>
            <p className="eyebrow">Prices</p>
            <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">Simple prices, <span className="text-violet">no surprises</span></h2>
            <p className="mt-4 max-w-2xl text-mute">One price for the site, then your choice: a monthly plan where I handle everything, or no monthly fee at all.</p>
          </Reveal>
          {/* Four across on a wide screen, two by two below that, one column on a phone. */}
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1.12fr] xl:gap-4">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06} className="h-full">
                <div className={`flex h-full flex-col rounded-2xl p-7 xl:p-5 ${p.star ? 'on-violet shadow-[0_30px_60px_-30px_rgb(91_33_182/0.8)]' : 'on-sand'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[18px] font-[650]">{p.name}</h3>
                    {p.star && <span className="tag shrink-0 whitespace-nowrap">Hands-off</span>}
                  </div>
                  <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                    <span className="display text-[3.2rem] xl:text-[2.7rem]">{p.price}</span>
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
            {/* The top option, with no number on it (John, 2026-12-19: add an option that says "inquire for
                pricing" so the prices beside it read as the affordable ones; then "put it next to the others,
                and it has to stand out as being worth a lot more"). So: same row, last, wider and taller than
                the rest, dark with a light edge. It is a real offer, the bigger jobs that used to be a footnote
                here, so only list work John actually takes on. */}
            <Reveal delay={PLANS.length * 0.06} className="h-full xl:-my-5 xl:h-auto">
              <div className="plan-top on-forest flex h-full flex-col rounded-2xl p-7 xl:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[18px] font-[650]">Custom build</h3>
                  <span className="tag tag-top shrink-0 whitespace-nowrap">Premium</span>
                </div>
                <p className="display mt-5 text-[clamp(2rem,2.5vw,2.25rem)] leading-[1.08]">Inquire for pricing</p>
                <p className="mt-3 text-[15px] text-mute">Designed and built around your business, and priced per project. You get the price up front, before any work starts.</p>
                <p className="mt-6 border-t border-line pt-6 text-[13.5px] font-[650] text-lilac">Everything in Website, plus what you need:</p>
                <ul className="mt-3 space-y-2.5 text-[15.5px]">
                  {CUSTOM.map((it) => (
                    <li key={it} className="flex gap-3"><span aria-hidden="true" className="text-lilac">✓</span><span>{it}</span></li>
                  ))}
                </ul>
                <div className="mt-auto pt-8"><a href="#contact" className="btn btn-main w-full justify-center">Inquire</a></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="packages" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <Reveal>
            <p className="eyebrow">Packages</p>
            <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">Pick how much <span className="text-violet">you want handled</span></h2>
            <p className="mt-4 max-w-2xl text-mute">Four packages that build on each other, from a Google profile on its own to everything done for you, and add-ons you can put on any of them.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1.12fr] xl:gap-4">
            {TIERS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06} className="h-full">
                <div className="on-sand flex h-full flex-col rounded-2xl p-7 xl:p-5">
                  <p className="text-[13.5px] font-[650] text-violet">{t.who}</p>
                  <h3 className="mt-1 text-[20px] font-[650]">{t.name}</h3>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                    <span className="display text-[3.2rem] xl:text-[2.7rem]">{t.price}</span>
                    <span className="text-[15px] text-mute">{t.per}</span>
                  </p>
                  {t.lead && <p className="mt-6 border-t border-line pt-6 text-[13.5px] font-[650] text-violet">{t.lead}</p>}
                  <ul className={`space-y-2.5 text-[15.5px] ${t.lead ? 'mt-3' : 'mt-6 border-t border-line pt-6'}`}>
                    {t.items.map((it) => (
                      <li key={it} className="flex gap-3"><span aria-hidden="true" className="text-violet">✓</span><span>{it}</span></li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <a href="#contact" data-ask={t.ask || undefined} aria-label={t.ask ? `Get started with ${t.name}` : undefined} className="inline-flex min-h-11 items-center gap-1.5 text-[15.5px] font-[650] text-violet underline decoration-violet/40 underline-offset-4">{t.ask ? 'Get started' : 'Get my free mockup'} <span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </Reveal>
            ))}
            {/* The top tier: the only one with no number on it. */}
            <Reveal delay={TIERS.length * 0.06} className="h-full xl:-my-5 xl:h-auto">
              <div className="plan-top on-forest flex h-full flex-col rounded-2xl p-7 xl:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[20px] font-[650]">{TOP.name}</h3>
                  <span className="tag tag-top shrink-0 whitespace-nowrap">Top tier</span>
                </div>
                <p className="mt-1 text-[13.5px] font-[650] text-lilac">All of it handled for you</p>
                <p className="display mt-5 text-[clamp(2rem,2.5vw,2.25rem)] leading-[1.08]">Inquire for pricing</p>
                <p className="mt-6 border-t border-line pt-6 text-[13.5px] font-[650] text-lilac">Everything in Website Plus, plus:</p>
                <ul className="mt-3 space-y-2.5 text-[15.5px]">
                  {TOP.items.map((it) => (
                    <li key={it} className="flex gap-3"><span aria-hidden="true" className="text-lilac">✓</span><span>{it}</span></li>
                  ))}
                </ul>
                <div className="mt-auto pt-8"><a href="#contact" data-ask={TOP.ask} aria-label="Inquire about Full Presence" className="btn btn-main w-full justify-center">Inquire</a></div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-10 xl:mt-14">
            <div className="on-sand rounded-2xl p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-[20px] font-[650]">Add-ons</h3>
                <p className="text-[15px] text-mute">Sold to anyone, with or without a package.</p>
              </div>
              <ul className="mt-5 grid gap-x-10 border-t border-line md:grid-cols-2">
                {ADDONS.map((a) => (
                  <li key={a.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                    <span>
                      <span className="block text-[16px] font-[620]">{a.name}</span>
                      {a.note && <span className="block text-[14.5px] text-mute">{a.note}</span>}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[16px] font-[700]">{a.price}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <a href="#contact" data-ask="Add-ons" className="inline-flex min-h-11 items-center gap-1.5 text-[15.5px] font-[650] text-violet underline decoration-violet/40 underline-offset-4">Ask about an add-on <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="questions" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <Reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">Questions people <span className="text-violet">ask</span></h2>
          </Reveal>
          {/* Shown in full, not behind click-to-open rows: three across, two on a tablet, one on a phone. */}
          <div className="faq mt-10">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={(i % 3) * 0.06} className="faq-item">
                <h3 className="text-[18px] font-[620] leading-snug [font-stretch:108%]">{f.q}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-mute">{f.a}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 pb-8 pt-16 md:px-8">
          <div className="on-violet rounded-[28px] px-5 py-12 shadow-[0_40px_80px_-40px_rgb(91_33_182/0.75)] md:px-12 md:py-16">
            <Reveal className="text-center">
              <p className="eyebrow">{ask ? 'Inquiry' : 'Free mockup'}</p>
              <h2 className="display mt-3 text-[clamp(2.2rem,5vw,3.6rem)]">{ask ? `Ask about ${ABOUT[ask] ?? ask.toLowerCase()}` : 'Want to see yours?'}</h2>
              <p className="mx-auto mt-4 max-w-xl">{ask ? "Tell me about your business and what you have in mind. I'll write back with what it would take." : "Tell me about your business. If it's a fit, I'll build a mockup you can click through, free."}</p>
              <p className="mx-auto mt-3 max-w-xl text-[15.5px]">Rather talk? Email <a href={`mailto:${EMAIL}`} className="font-[650] underline underline-offset-4">{EMAIL}</a> or call or text <a href={`tel:${PHONE_TEL}`} className="font-[650] underline underline-offset-4 whitespace-nowrap">{PHONE}</a>, or <a href={BOOKING} target="_blank" rel="noopener" className="font-[650] underline underline-offset-4 whitespace-nowrap">book a 30-minute call</a>.</p>
            </Reveal>
            <Reveal delay={0.08} className="mx-auto mt-10 max-w-3xl"><ContactForm interest={ask} /></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
