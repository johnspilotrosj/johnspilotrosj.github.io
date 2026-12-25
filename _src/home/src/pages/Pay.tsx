import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Reveal from '../ui/Reveal';
import Droop from '../ui/Droop';
import { PAY_LINKS, linkState, payHref, payingFor, payMode, type PayKey } from '../pay';
import { SITES } from '../sites';

/* One card per package, in the order of the front page's Prices row (Home.tsx TIERS + TOP), and
   the same prices. Website Plus has the same $950 build as Website, so it reuses that link.
   Full Presence is inquiry-only (no number anywhere on the site), so it has no button: John
   emails that client a link once the price is agreed. */
const PACKAGES: { name: string; note: string; lines: { key: PayKey; price: string; per: string; cta: string }[] }[] = [
  {
    name: 'Get Found', note: 'No website needed. The setup comes first, then the monthly plan. Cancel anytime.',
    lines: [
      { key: 'foundSetup', price: '$250', per: 'setup, one time', cta: 'Pay $250' },
      { key: 'foundMonthly', price: '$50', per: 'a month', cta: 'Start the plan' },
    ],
  },
  {
    name: 'Website', note: 'The build is due once you have approved your finished site, before it goes live on your domain. The plan is optional: hosting, updates and your Google Business Profile. Cancel anytime.',
    lines: [
      { key: 'build', price: '$950', per: 'one time', cta: 'Pay $950' },
      { key: 'monthly', price: '$100', per: 'a month', cta: 'Start the plan' },
      { key: 'yearly', price: '$1,000', per: 'a year', cta: 'Pay for a year' },
    ],
  },
  {
    name: 'Website Plus', note: 'The same $950 build, due once you have approved your finished site, then the Website Plus plan. Cancel anytime.',
    lines: [
      { key: 'build', price: '$950', per: 'one time', cta: 'Pay $950' },
      { key: 'plusMonthly', price: '$200', per: 'a month', cta: 'Start the plan' },
    ],
  },
];

/** A button shows only for a real Stripe link (live or test), never for a blank or mistyped one. */
const isOn = (link: string) => linkState(link) === 'live' || linkState(link) === 'test';

export default function Pay() {
  const mode = payMode(PAY_LINKS); // off until the Stripe links are pasted into src/pay.ts
  const who = payingFor(typeof location !== 'undefined' ? location.search : '', SITES);
  return (
    <>
      <Nav />
      <main id="main" className="isolate">
        <section className="on-forest wash">
          <div className="rise mx-auto max-w-5xl px-5 pb-12 pt-14 md:px-8 lg:pt-20">
            <p className="eyebrow">Payments</p>
            <h1 className="display mt-4 text-[clamp(2.4rem,6vw,4.2rem)]">Pay for your website</h1>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-mute">
              {mode === 'off'
                ? "Once you've approved your finished site, I'll email you a secure payment link. Nothing is due before then."
                : 'Pick what we agreed on. You pay by card on Stripe’s secure checkout, so your card details never touch this site.'}
            </p>
            {who && mode !== 'off' && <p className="mt-5 flex flex-wrap items-center gap-2.5 text-[16px]"><span className="tag tag-violet">Paying for</span>{who.name}</p>}
          </div>
          <Droop flip />
        </section>

        <div className="after-wash mx-auto max-w-5xl px-5 md:px-8">
          {mode === 'test' && (
            <p role="status" className="mb-6 rounded-xl border border-violet/40 bg-violet/10 px-4 py-3 text-[15px]">
              <strong className="font-[680]">Test mode.</strong> These buttons use Stripe test links, so no real card is charged.
            </p>
          )}
          <div className="grid gap-5 md:grid-cols-2">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06} className="h-full">
                <div className="on-sand flex h-full flex-col rounded-2xl p-7">
                  <h2 className="text-[20px] font-[650]">{p.name}</h2>
                  <p className="mt-2 text-[15px] text-mute">{p.note}</p>
                  <ul className="mt-5 divide-y divide-line border-t border-line">
                    {p.lines.map((l) => {
                      const link = PAY_LINKS[l.key];
                      return (
                        <li key={l.key} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
                          <p className="flex items-baseline gap-2"><span className="display text-[2rem]">{l.price}</span><span className="text-mute">{l.per}</span></p>
                          {isOn(link) && <a href={payHref(link, who?.slug)} aria-label={`${p.name}: ${l.cta}, ${l.price} ${l.per}`} className="btn btn-main" rel="noopener">{l.cta}</a>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
            <Reveal delay={PACKAGES.length * 0.06} className="h-full">
              <div className="plan-top on-forest flex h-full flex-col rounded-2xl p-7">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[20px] font-[650]">Full Presence</h2>
                  <span className="tag tag-top shrink-0 whitespace-nowrap">Top tier</span>
                </div>
                <p className="mt-2 text-[15px] text-mute">Priced for each business, so there is no button here. Once we have agreed what yours includes and what it costs, I'll email you your own payment link.</p>
                <div className="mt-auto pt-6"><a href="/#contact" className="btn btn-main">Ask about Full Presence</a></div>
              </div>
            </Reveal>
          </div>
          {(isOn(PAY_LINKS.mlsMonthly) || isOn(PAY_LINKS.mlsYearly)) && (
            <Reveal>
              <div className="on-sand mt-5 flex flex-col gap-5 rounded-2xl p-7 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-[18px] font-[650]">Plan with MLS search</h2>
                  <p className="mt-2 max-w-xl text-[15px] text-mute">For real estate agents who added live listing search. The same plan, plus the MLS feed: $150 a month or $1,500 a year.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {isOn(PAY_LINKS.mlsMonthly) && <a href={payHref(PAY_LINKS.mlsMonthly, who?.slug)} className="btn btn-main" rel="noopener">Start at $150 a month</a>}
                  {isOn(PAY_LINKS.mlsYearly) && <a href={payHref(PAY_LINKS.mlsYearly, who?.slug)} className="btn btn-main" rel="noopener">Pay $1,500 for a year</a>}
                </div>
              </div>
            </Reveal>
          )}
          {mode !== 'off' && <Reveal><p className="mt-6 text-[15px] text-mute">Payments are handled by Stripe. I never see or store your card number.</p></Reveal>}
          <Reveal><p className="mt-6 text-[15px] text-mute">Add-ons (a site audit, a photo and video day, extra reels and the rest) are paid through a link I email you when you order one.</p></Reveal>
          <Reveal><p className="mt-6 text-[15px] text-mute">Chose no monthly fee? There's nothing to pay here after the build. Changes are billed one at a time. Questions? <a className="text-chalk underline decoration-violet decoration-2 underline-offset-4" href="/#contact">Send me a note</a>.</p></Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
