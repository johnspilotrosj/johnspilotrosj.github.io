import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Droop from '../ui/Droop';

/** Where Stripe sends people after they pay (set as each Payment Link's "After payment" redirect). */
export default function Thanks() {
  return (
    <>
      <Nav />
      <main id="main" className="isolate">
        <section className="on-forest wash">
          <div className="rise mx-auto max-w-3xl px-5 pb-12 pt-14 md:px-8 lg:pt-20">
            <p className="eyebrow">Payment</p>
            <h1 className="display mt-4 text-[clamp(2.4rem,6vw,4.2rem)]">Thank you<span className="text-violet">.</span></h1>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-mute">Thanks for your payment. I'll email you to confirm it and line up the next step.</p>
          </div>
          <Droop />
        </section>

        <div className="after-wash mx-auto max-w-3xl px-5 md:px-8">
          <div className="on-sand rounded-2xl p-7 md:p-9">
            <h2 className="text-[20px] font-[680] [font-stretch:108%]">What happens next</h2>
            <ol className="mt-5 space-y-4 text-[16px]">
              {[
                'Stripe lets me know your payment came in.',
                "I'll email you to confirm it and line up putting your site live on your own domain.",
                'On the monthly or yearly plan, Stripe charges the same card each time. There is no contract, and you can cancel anytime by emailing me.',
              ].map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-violet-fill font-mono text-[13px] font-[600] text-white">{i + 1}</span>
                  <span className="pt-0.5">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/portal/" className="btn btn-main">Back to your site</a>
              <a href="/#contact" className="btn btn-ghost">Ask a question</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
