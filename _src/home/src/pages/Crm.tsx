import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Wordmark } from '../ui/Nav';
import { open, type Sealed } from '../sealed';

/* Shape written by outputs/crm/export_site_crm.py (every value a string, "" when blank). */
type Touch = { ts: string; dir: string; text: string };
type Lead = {
  id: string; business: string; owner: string; town: string; email: string; phone: string;
  stage: string; sentiment: string; said: string; quote: string; mockup: string; next: string; last: string;
  history: Touch[];
};
type Data = { generated: string; totals: { contacted: number; replied: number; pricing: number; won: number; revenue: number }; leads: Lead[] };

const CLOSED = new Set(['Closed lost', 'Do not contact']);
const TOOLS = [
  { label: 'Payment page', href: '/pay/', note: '' },
  { label: 'Work directory', href: '/work/', note: '' },
  { label: 'Open house sign-in', href: '/signin/', note: '' },
  { label: 'RE Dashboard', href: '/dashboard/', note: 'needs its database rebuilt' },
];

function when(ts: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}):(\d{2}))?/.exec(ts);
  if (!m) return ts;
  const d = new Date(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0));
  const day = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric' });
  return m[4] ? `${day}, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}` : day;
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-line bg-panel px-4 py-3">
      <p className="text-[12px] text-mute">{label}</p>
      <p className="mt-0.5 text-[24px] font-[700] [font-stretch:110%]">{value}</p>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  if (!v) return null;
  return (
    <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
      <dt className="text-[13px] text-mute">{k}</dt>
      <dd className="text-[15px]">{v}</dd>
    </div>
  );
}

function LeadCard({ l }: { l: Lead }) {
  const mockup = l.mockup ? (l.mockup.startsWith('http') ? l.mockup : `https://${l.mockup}`) : '';
  return (
    <article className="rounded-2xl border border-line bg-panel p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[19px] font-[680] leading-tight [font-stretch:106%]">{l.business}</h3>
          <p className="mt-1 text-[14px] text-mute">{[l.owner, l.town].filter(Boolean).join(' · ')}</p>
        </div>
        <span className={`tag ${CLOSED.has(l.stage) ? '' : '!border-sun/50 !text-sun'}`}>{l.stage || 'No stage'}</span>
      </div>
      {l.quote && (
        <div className="mt-4 rounded-xl border border-sun/30 bg-sun/[0.06] px-4 py-3">
          <p className="text-[12px] uppercase tracking-[0.1em] text-sun">Quoted</p>
          <p className="mt-1 text-[15.5px]">{l.quote}</p>
        </div>
      )}
      <dl className="mt-4 space-y-2.5">
        <Row k={l.last ? `Said · ${when(l.last)}` : 'Said'} v={l.said} />
        <Row k="Mood" v={l.sentiment} />
        <Row k="Next" v={l.next} />
      </dl>
      <div className="mt-4 flex flex-wrap gap-2 text-[14px]">
        {mockup && <a className="btn btn-ghost !min-h-9 !px-3.5 !text-[14px]" href={mockup}>Mockup ↗</a>}
        {l.email && <a className="btn btn-ghost !min-h-9 !px-3.5 !text-[14px]" href={`mailto:${l.email}`}>{l.email}</a>}
        {l.phone && <a className="btn btn-ghost !min-h-9 !px-3.5 !text-[14px]" href={`tel:${l.phone.replace(/[^\d+]/g, '')}`}>{l.phone}</a>}
      </div>
      {l.history.length > 0 && (
        <details className="group mt-4 border-t border-line pt-3">
          <summary className="cursor-pointer list-none text-[14px] text-mute hover:text-chalk">
            <span className="inline-block transition-transform group-open:rotate-90">›</span> History ({l.history.length})
          </summary>
          <ol className="mt-3 space-y-2.5">
            {l.history.map((h, i) => (
              <li key={i} className="grid gap-0.5 text-[14px] sm:grid-cols-[8.5rem_1fr] sm:gap-3">
                <span className="text-mute">{h.dir === 'in' ? '← them' : '→ you'} · {when(h.ts)}</span>
                <span className="text-chalk/90">{h.text}</span>
              </li>
            ))}
          </ol>
        </details>
      )}
    </article>
  );
}

type Status = 'loading' | 'none' | 'locked' | 'opening' | 'open';

export default function Crm() {
  const [sealed, setSealed] = useState<Sealed | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [err, setErr] = useState('');
  const [data, setData] = useState<Data | null>(null);
  const pass = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch('/crm/data.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: Sealed) => { setSealed(j); setStatus('locked'); })
      .catch(() => setStatus('none'));
  }, []);

  useEffect(() => { if (status === 'locked') pass.current?.focus(); }, [status]);

  async function unlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!sealed) return;
    const p = String(new FormData(e.currentTarget).get('password') || '');
    if (!p) { setErr('Type your passphrase.'); return; }
    setErr('');
    setStatus('opening');
    try {
      setData(await open<Data>(sealed, p));
      setStatus('open');
    } catch {
      setErr("That passphrase didn't work.");
      setStatus('locked');
    }
  }

  function lock() { setData(null); setStatus('locked'); }

  if (status !== 'open' || !data) {
    return (
      <main className="grid min-h-svh place-items-center px-5">
        <div className="w-full max-w-sm">
          <Wordmark />
          <h1 className="mt-6 text-[26px] font-[720] [font-stretch:112%]">Owner</h1>
          {status === 'loading' && <p className="mt-3 text-mute">Loading…</p>}
          {status === 'none' && (
            <p className="mt-3 text-mute">No CRM data has been published yet. Run <code className="font-mono text-[13px] text-chalk">publish-crm.sh</code> after setting your passphrase.</p>
          )}
          {(status === 'locked' || status === 'opening') && (
            <form onSubmit={unlock} className="mt-5 space-y-3">
              <input type="text" name="username" value="owner" autoComplete="username" readOnly hidden />
              <label className="block">
                <span className="mb-1.5 block text-[14px] text-mute">Passphrase</span>
                <input ref={pass} className="field" name="password" type="password" autoComplete="current-password" />
              </label>
              <button type="submit" disabled={status === 'opening'} className="btn btn-sun w-full disabled:opacity-60">
                {status === 'opening' ? 'Unlocking…' : 'Unlock'}
              </button>
              <p role="alert" className="min-h-[1.4em] text-[14px] text-sun">{err}</p>
            </form>
          )}
          <p className="mt-6 text-[14px]"><a className="text-mute hover:text-chalk" href="/">← spilo.xyz</a></p>
        </div>
      </main>
    );
  }

  const openDeals = data.leads.filter((l) => !CLOSED.has(l.stage));
  const closed = data.leads.filter((l) => CLOSED.has(l.stage));
  const t = data.totals;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 md:px-8">
          <Wordmark />
          <button type="button" onClick={lock} className="btn btn-ghost !min-h-9 !px-4 !text-[14px]">Lock</button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10 md:px-8">
        <h1 className="display text-[clamp(2.2rem,5vw,3.4rem)]">CRM<span className="text-sun">.</span></h1>
        <p className="mt-2 text-[14px] text-mute">Everyone who wrote back, and what they were quoted. Updated {when(data.generated)}.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <Stat label="Contacted" value={t.contacted} />
          <Stat label="Wrote back" value={t.replied} />
          <Stat label="Pricing sent" value={t.pricing} />
          <Stat label="Won" value={t.won} />
          <Stat label="Revenue" value={`$${t.revenue.toLocaleString()}`} />
        </div>

        <h2 className="mt-12 text-[20px] font-[680]">Open deals <span className="text-mute">({openDeals.length})</span></h2>
        <div className="mt-4 grid gap-4">{openDeals.map((l) => <LeadCard key={l.id} l={l} />)}</div>

        <h2 className="mt-12 text-[20px] font-[680]">Said no <span className="text-mute">({closed.length})</span></h2>
        <p className="mt-1 text-[14px] text-mute">Don't contact these again.</p>
        <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-panel">
          {closed.map((l) => (
            <li key={l.id} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[14rem_1fr] sm:gap-4">
              <span className="font-[620]">{l.business}<span className="block text-[13px] font-normal text-mute">{l.town}{l.last ? ` · ${when(l.last)}` : ''}</span></span>
              <span className="text-[14.5px] text-mute">{l.sentiment || l.said}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-[20px] font-[680]">Tools</h2>
        <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-panel">
          {TOOLS.map((x) => (
            <li key={x.href}>
              <a href={x.href} className="flex min-h-12 items-center justify-between gap-3 px-5 hover:text-sun">
                <span>{x.label}{x.note && <span className="ml-2 text-[13px] text-mute">({x.note})</span>}</span><span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
