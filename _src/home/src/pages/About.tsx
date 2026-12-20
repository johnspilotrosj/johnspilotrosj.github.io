import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Droop from '../ui/Droop';
import Reveal from '../ui/Reveal';
import { EMAIL, PHONE, PHONE_TEL, PLACE } from '../contact';

/**
 * The About page, on its own (John, 2026-12-19: "the about page should be separate and should
 * copy my real estate page to a T"). It follows spilotrosrealty.com/about/ part for part:
 * breadcrumb, "Meet John Spilotros." with a short rule, portrait on the left, three paragraphs
 * and three ruled points on the right, then a band with four facts in a 2 by 2 card, a mark
 * with a two-line note beside it, and one button.
 *
 * The layout and the photo are the same; the words are about web design. Nothing here names
 * real estate, Keller Williams, Boise or the Treasure Valley (standing rules for
 * spilo.xyz copy). Phone, email and the town (McCall, Idaho) were added 2026-12-20 on John's say-so, and the facts are ones his own pages already state.
 */

const POINTS = [
  { title: 'Small business focus', body: 'Small businesses, realtors and CPAs included, are the only clients I take on, so I know what a site like yours needs and what it can skip.' },
  { title: 'Fast communication', body: "I'm the one who answers when you write, and updates are usually done the same or next business day. You always know where things stand." },
  { title: 'Straight guidance', body: "Whether you need a full site or one page, my advice is based on what's best for your business, not on what makes the bigger invoice." },
];

const FACTS: { label: string; value?: string; list?: string[]; contact?: boolean }[] = [
  { label: 'Role', value: 'Web designer and developer' },
  { label: 'Business', value: 'John Spilotros Web Design' },
  { label: 'Based in', value: PLACE },
  { label: 'Reach me', contact: true },
  // John: "should be bulleted". A fact with `list` shows as bullets, one per line.
  { label: 'Who I work with', list: ['Small businesses', 'Realtors', 'CPAs'] },
  { label: 'How you pay', value: 'Free mockup first · $950 only after you approve the finished site' },
];

export default function About() {
  return (
    <>
      <Nav />
      <main id="main" className="isolate [--wash:clamp(6.5rem,13vw,10rem)]">
        <section className="on-forest wash">
          <div className="rise mx-auto max-w-6xl px-5 pb-6 pt-10 md:px-8 lg:pt-14">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2.5 text-[13.5px] text-mute">
                <li><a href="/" className="transition-colors hover:text-chalk">Home</a></li>
                <li aria-hidden="true" className="opacity-60">/</li>
                <li><span aria-current="page" className="text-chalk">About</span></li>
              </ol>
            </nav>
            <h1 className="display mt-5 text-[clamp(2.4rem,6vw,4.2rem)]">Meet John Spilotros.</h1>
            <span aria-hidden="true" className="mt-7 block h-0.5 w-[clamp(4rem,10vw,7rem)] bg-sand" />
          </div>
          <Droop flip />
        </section>

        <section className="after-wash mx-auto max-w-6xl px-5 pb-16 md:px-8 lg:pb-20">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="about-portrait">
                <img src="/assets/about/john.jpg" alt="John Spilotros, web designer" width="672" height="840" />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-5 text-[17.5px] leading-[1.7]">
                <p>I design and build websites for small businesses. I've spent years building websites and running digital marketing, so when I build yours, the design, the wording, and how it shows up on Google get done right. That matters when most customers look a business up online before they ever call.</p>
                <p>I work with small businesses, including realtors and CPAs. I answer when you write, I give you a straight answer even when it's not the one you want, and I stay on top of every detail from the first mockup to launch day.</p>
                <p>Outside of web design, I'm a Muay Thai fighter, an EMT, and a student pilot. The ring taught me discipline, EMT work taught me to stay calm when things go sideways, and flight training taught me to run the checklist every single time. All three show up in how I handle your site.</p>
              </div>
              <div className="mt-9">
                {POINTS.map((p) => (
                  <div key={p.title} className="about-point">
                    <h2 className="text-[19px] font-[620] [font-stretch:108%]">{p.title}</h2>
                    <p className="mt-1 text-[15px] leading-relaxed text-mute">{p.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="on-sand border-y border-line">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 lg:py-20">
            <Reveal>
              <div className="grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
                <dl className="about-facts">
                  {FACTS.map((f) => (
                    <div key={f.label} className="about-fact">
                      <dt>{f.label}</dt>
                      {f.contact ? (
                        <dd>
                          <a href={`mailto:${EMAIL}`} className="underline decoration-violet/40 underline-offset-4">{EMAIL}</a><br />
                          <a href={`tel:${PHONE_TEL}`} className="underline decoration-violet/40 underline-offset-4">{PHONE}</a>
                        </dd>
                      ) : f.list ? (
                        <dd>
                          <ul className="about-bullets">
                            {f.list.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </dd>
                      ) : (
                        <dd>{f.value}</dd>
                      )}
                    </div>
                  ))}
                </dl>
                <div className="flex items-center gap-5">
                  <span aria-hidden="true" className="flex-none text-[34px] font-[800] leading-none tracking-[-0.03em] [font-stretch:125%]">spilo<span className="text-violet">.</span></span>
                  <p className="text-[14px] leading-relaxed text-mute">No contract, ever.<br />Your site and your domain stay in your name.</p>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="mt-10 lg:mt-12">
                <a href="/#contact" className="btn btn-main">Get a free mockup</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
