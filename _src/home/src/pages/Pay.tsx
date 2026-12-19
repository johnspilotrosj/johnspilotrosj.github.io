import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Reveal from '../ui/Reveal';
import Droop from '../ui/Droop';
import { PAY_LINKS, linkState, payHref, payingFor, payMode } from '../pay';
import { SITES } from '../sites';

const OPTIONS = [
  { key: 'build' as const, name: 'Website build', price: '$950', per: 'one time', cta: 'Pay $950', note: 'Due once you have approved your finished site, before it goes live on your domain.' },
  { key: 'monthly' as const, name: 'Monthly plan', price: '$100', per: 'a month', cta: 'Start the monthly plan', note: 'Hosting, updates and your Google Business Profile. Cancel anytime.' },
  { key: 'yearly' as const, name: 'Yearly plan', price: '$1,000', per: 'a year', cta: 'Pay for a year', note: 'The monthly plan, paid up front for 12 months.' },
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
            <h1 className="display mt-4 text-[clamp(2.4rem,6vw,4.2rem)]">Pay for your website<span className="text-violet">.</span></h1>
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
          <div className="grid gap-5 md:grid-cols-3">
            {OPTIONS.map((o, i) => {
              const link = PAY_LINKS[o.key];
              const on = isOn(link);
              return (
                <Reveal key={o.key} delay={i * 0.06} className="h-full">
                  <div className="on-sand flex h-full flex-col rounded-2xl p-7">
                    <h2 className="text-[18px] font-[650]">{o.name}</h2>
                    <p className="mt-4 flex items-baseline gap-2"><span className="display text-[2.8rem]">{o.price}</span><span className="text-mute">{o.per}</span></p>
                    <p className="mt-3 flex-1 text-[15px] text-mute">{o.note}</p>
                    {on && <a href={payHref(link, who?.slug)} className="btn btn-main mt-6" rel="noopener">{o.cta}</a>}
                  </div>
                </Reveal>
              );
            })}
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
          <Reveal><p className="mt-6 text-[15px] text-mute">Chose no monthly fee? There's nothing to pay here after the build. Changes are billed one at a time. Questions? <a className="text-chalk underline decoration-violet decoration-2 underline-offset-4" href="/#contact">Send me a note</a>.</p></Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
