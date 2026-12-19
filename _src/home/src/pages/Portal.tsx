import { useEffect, useMemo, useState } from 'react';
import { SITES, type Site } from '../sites';
import { matchSites, slugFromHash, statusLine } from '../portal';

const changeHref = (s: Site) => `/?business=${encodeURIComponent(s.name)}#contact`;
const openHref = (s: Site) => (s.status === 'live' && s.domain ? `https://${s.domain}` : s.href);

function Chip({ s }: { s: Site }) {
  return <span className={`p-chip ${s.status === 'live' ? 'p-chip-live' : 'p-chip-concept'}`}>{s.status === 'live' ? 'Live' : 'Concept'}</span>;
}

function Actions({ s }: { s: Site }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a href={openHref(s)} className="p-btn p-btn-lake">Open your site <span aria-hidden="true">↗</span></a>
      <a href={changeHref(s)} className="p-btn p-btn-line">Request a change</a>
    </div>
  );
}

/** Desktop: the selected business shown big, with a live phone preview of the real page. */
function Stage({ s }: { s: Site }) {
  return (
    <div key={s.slug} className="p-fade mx-auto max-w-[66rem]">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3"><Chip s={s} /><span className="text-[14px] p-mute">{statusLine(s)}</span></div>
          <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.9rem)] font-[760] leading-[1.05] tracking-[-0.02em]">{s.name}</h2>
          <p className="mt-2 text-[16px] p-mute">{s.kind} · {s.town}, Idaho</p>
        </div>
        <Actions s={s} />
      </div>

      <div className="relative mt-10 pb-16 pr-[150px] xl:pr-[170px]">
        <a href={openHref(s)} className="block" aria-label={`Open the ${s.name} website`}>
          <div className="p-frame">
            <div className="p-frame-bar" aria-hidden="true"><i /><i /><i /><span>spilo.xyz{s.href}</span></div>
            <img src={s.shot} alt={`${s.name} website on a computer`} width={1200} height={750} />
          </div>
        </a>
        <a href={openHref(s)} className="absolute bottom-0 right-0 block" aria-label={`Open the ${s.name} website on your phone`}>
          <div className="p-phone">
            <div className="p-phone-screen">
              <iframe key={s.slug} src={s.href} title={`${s.name} website on a phone`} loading="lazy" tabIndex={-1} aria-hidden="true" />
            </div>
          </div>
        </a>
      </div>

      <p className="mt-2 text-[14.5px] p-mute">
        Happy with it? <a href="/pay/" className="font-[600] text-[#1f6f78] underline decoration-[#1f6f78]/30 underline-offset-4 hover:decoration-[#1f6f78]">Approved your site? Pay here</a> and I'll put it live on your own domain.
      </p>
    </div>
  );
}

/** Phones: one card per business, everything on it. */
function Card({ s, picked }: { s: Site; picked: boolean }) {
  return (
    <li id={`m-${s.slug}`} className={`p-panel rounded-2xl border p-rule p-3 ${picked ? 'ring-2 ring-[#1f6f78]/40' : ''}`}>
      <a href={openHref(s)} className="block" aria-label={`Open the ${s.name} website`}>
        <img src={s.shot} alt="" width={1200} height={750} loading="lazy" className="block aspect-[16/10] w-full rounded-xl border p-rule object-cover object-top" />
      </a>
      <div className="px-1.5 pb-1.5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[19px] font-[720] leading-tight">{s.name}</h2>
            <p className="mt-0.5 text-[14.5px] p-mute">{s.kind} · {s.town}</p>
          </div>
          <Chip s={s} />
        </div>
        <div className="mt-4"><Actions s={s} /></div>
      </div>
    </li>
  );
}

export default function Portal() {
  const [q, setQ] = useState('');
  const [slug, setSlug] = useState(() => slugFromHash(typeof location !== 'undefined' ? location.hash : '', SITES));
  const shown = useMemo(() => matchSites(SITES, q), [q]);
  const site = SITES.find((s) => s.slug === slug) ?? SITES[0];

  /* A shared link like /portal/#triangle-tavern opens on that business. */
  useEffect(() => {
    const onHash = () => setSlug(slugFromHash(location.hash, SITES));
    window.addEventListener('hashchange', onHash);
    if (location.hash) document.getElementById(`m-${slugFromHash(location.hash, SITES)}`)?.scrollIntoView({ block: 'start' });
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  function pick(s: Site) {
    setSlug(s.slug);
    history.replaceState(null, '', `#${s.slug}`);
  }

  return (
    <div className="min-h-svh lg:grid lg:h-svh lg:grid-cols-[minmax(320px,380px)_1fr]">
      <aside className="flex flex-col border-b p-rule lg:h-svh lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="px-5 pt-6 lg:px-7">
          <div className="flex items-center justify-between gap-3">
            <a href="/" className="inline-flex min-h-11 items-baseline gap-2">
              <span className="text-[21px] font-[800] tracking-[-0.03em] [font-stretch:125%]">spilo<span className="text-[#1f6f78]">.</span></span>
              <span className="text-[13px] p-mute">Client portal</span>
            </a>
            <a href="/" className="text-[14px] p-mute hover:text-[#18221d]">← Home</a>
          </div>
          <h1 className="mt-8 text-[34px] font-[760] leading-[1.05] tracking-[-0.02em]">Find your website</h1>
          <p className="mt-2 text-[16px] p-mute">Tap your business to see your site on a computer and a phone.</p>
          <label className="relative mt-6 block">
            <span className="sr-only">Search by business or town</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#8a918a]" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="9" r="6" /><path d="m14 14 4 4" strokeLinecap="round" /></svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Business name or town" className="p-search" autoComplete="off" />
          </label>
          <p className="mt-3 text-[13px] p-mute" aria-live="polite">{q ? `${shown.length} of ${SITES.length} businesses` : `${SITES.length} businesses`}</p>
        </div>

        {/* Desktop directory */}
        <ul className="mt-2 hidden flex-1 space-y-1 px-3 pb-6 lg:block lg:px-4">
          {shown.map((s) => (
            <li key={s.slug}>
              <button type="button" onClick={() => pick(s)} aria-current={s.slug === site.slug ? 'true' : undefined} className="p-row">
                <img src={s.shot} alt="" width={72} height={45} className="p-thumb" />
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-[15.5px] font-[650] leading-snug">{s.name}</span>
                  <span className="mt-0.5 flex items-center gap-2 text-[13.5px] p-mute">{s.town}<Chip s={s} /></span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Phone cards */}
        <ul className="mt-3 space-y-4 px-5 pb-8 lg:hidden">
          {shown.map((s) => <Card key={s.slug} s={s} picked={s.slug === site.slug && !!location.hash} />)}
        </ul>

        {shown.length === 0 && (
          <p className="px-5 pb-8 text-[15px] p-mute lg:px-7">No business matches “{q}”. <button type="button" className="font-[600] text-[#1f6f78] underline underline-offset-4" onClick={() => setQ('')}>Show all</button></p>
        )}

        <div className="mt-auto border-t p-rule px-5 py-5 text-[14px] p-mute lg:px-7">
          Don't see yours? <a href="/#contact" className="font-[600] text-[#1f6f78] underline decoration-[#1f6f78]/30 underline-offset-4 hover:decoration-[#1f6f78]">Get a free mockup</a>
        </div>
      </aside>

      <main className="p-stage hidden overflow-y-auto px-8 py-10 lg:block xl:px-14 xl:py-14">
        {site && <Stage s={site} />}
      </main>
    </div>
  );
}
