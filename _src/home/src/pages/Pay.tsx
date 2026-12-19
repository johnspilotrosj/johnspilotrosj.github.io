import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Reveal from '../ui/Reveal';
import { PAY_LINKS } from '../pay';

const OPTIONS = [
  { key: 'build' as const, name: 'Website build', price: '$950', per: 'one time', cta: 'Pay $950', note: 'Due once you have approved your finished site, before it goes live on your domain.' },
  { key: 'monthly' as const, name: 'Monthly plan', price: '$100', per: 'a month', cta: 'Start the monthly plan', note: 'Hosting, updates and your Google Business Profile. Cancel anytime.' },
  { key: 'yearly' as const, name: 'Yearly plan', price: '$1,000', per: 'a year', cta: 'Pay for a year', note: 'The monthly plan, paid up front for 12 months.' },
];

export default function Pay() {
  const any = OPTIONS.some((o) => PAY_LINKS[o.key]);
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-5xl px-5 pt-14 md:px-8 lg:pt-20">
        <div className="rise">
          <p className="eyebrow">Payments</p>
          <h1 className="display mt-4 text-[clamp(2.4rem,6vw,4.2rem)]">Pay for your website<span className="text-violet">.</span></h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-mute">
            {any
              ? 'Pick what you agreed to. Card payments run through Stripe, so your card details never touch this site.'
              : "Once you've approved your finished site, I'll email you a secure payment link. Nothing is due before then."}
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {OPTIONS.map((o, i) => {
            const href = PAY_LINKS[o.key];
            return (
              <Reveal key={o.key} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-panel p-7">
                  <h2 className="text-[18px] font-[650]">{o.name}</h2>
                  <p className="mt-4 flex items-baseline gap-2"><span className="display text-[2.8rem]">{o.price}</span><span className="text-mute">{o.per}</span></p>
                  <p className="mt-3 flex-1 text-[15px] text-mute">{o.note}</p>
                  {href && <a href={href} className="btn btn-main mt-6" rel="noopener">{o.cta}</a>}
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal><p className="mt-8 text-[15px] text-mute">Chose no monthly fee? There's nothing to pay here after the build. Changes are billed one at a time. Questions? <a className="text-chalk underline decoration-line underline-offset-4 hover:decoration-violet" href="/#contact">Send me a note</a>.</p></Reveal>
      </main>
      <Footer />
    </>
  );
}
