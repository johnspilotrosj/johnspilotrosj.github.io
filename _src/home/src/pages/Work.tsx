import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Reveal from '../ui/Reveal';
import SiteCard from '../ui/SiteCard';
import { SITES } from '../sites';

export default function Work() {
  const live = SITES.filter((s) => s.status === 'live').length;
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-6xl px-5 pt-14 md:px-8 lg:pt-20">
        <div className="rise">
          <p className="eyebrow">Work · {SITES.length} sites</p>
          <h1 className="display mt-4 text-[clamp(2.6rem,6.4vw,4.6rem)]">Sites built for Idaho businesses<span className="text-sun">.</span></h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-mute">
            Each one is a working site you can click through. <span className="text-chalk">Concept</span> means a free mockup I made for that business to try out
            {live > 0 ? <>; <span className="text-chalk">Live</span> means it's running on the owner's own domain.</> : '.'}
          </p>
        </div>
        <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {SITES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.06}><SiteCard site={s} big /></Reveal>
          ))}
        </div>
        <Reveal className="mt-24 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-panel p-7 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="display text-[clamp(1.8rem,3.6vw,2.6rem)]">Want one for your business?</h2>
            <p className="mt-3 text-mute">I'll build you a free mockup. You only pay if you approve the finished site.</p>
          </div>
          <a href="/#contact" className="btn btn-sun shrink-0">Get a free mockup</a>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
