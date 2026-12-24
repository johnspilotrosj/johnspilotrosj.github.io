import { useEffect, useRef, useState, type FormEvent } from 'react';
import { EMAIL } from '../contact';

const ENDPOINT = 'https://formspree.io/f/mvzjjkjb';
type State = 'idle' | 'sending' | 'sent' | 'error';

/** Posts to Formspree, which emails John. Works as a plain form if fetch fails to load. */
export default function ContactForm({ interest = '' }: { interest?: string }) {
  const [state, setState] = useState<State>('idle');
  const business = useRef<HTMLInputElement>(null);
  const [from, setFrom] = useState('');

  /* /?business=Name#contact (from the client portal's "Request a change") fills in the business.
     Done after the page is up, because the built HTML is the same for every visitor. */
  useEffect(() => {
    const preset = new URLSearchParams(location.search).get('business');
    if (preset && business.current && !business.current.value) business.current.value = preset;
  }, []);

  /* /?from=<label> is how a link in one of John's emails says which message it came from. Kept for
     the visit (so it survives clicking around the site) and sent with the form, so each inquiry shows
     where it started. Letters, digits, dash and underscore only. No cookie, no third party. */
  useEffect(() => {
    const clean = (v: string | null) => (v ?? '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
    let value = clean(new URLSearchParams(location.search).get('from'));
    try {
      if (value) sessionStorage.setItem('spilo-from', value);
      else value = clean(sessionStorage.getItem('spilo-from'));
    } catch { /* storage blocked: the label from the address still counts for this page */ }
    setFrom(value);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" className="on-sand rounded-2xl p-8">
        <p className="display text-[28px]">Thanks, got it.</p>
        <p className="mt-3 text-mute">I'll get back to you by email soon.</p>
      </div>
    );
  }

  return (
    <form action={ENDPOINT} method="POST" onSubmit={submit} className="on-sand grid gap-4 rounded-2xl p-5 text-left sm:grid-cols-2 sm:p-7">
      {/* interest: set when the visitor came from a service card's Inquire button ("Reel editing", "Social media"). */}
      <input type="hidden" name="_subject" value={`spilo.xyz ${interest ? interest.toLowerCase() : 'web design'} inquiry${from ? ` (from ${from})` : ''}`} />
      <input type="hidden" name="interest" value={interest || 'Website'} />
      <input type="hidden" name="from" value={from} />
      <label className="block">
        <span className="mb-1.5 block text-[14px] text-mute">Your name</span>
        <input className="field" name="name" autoComplete="name" required />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[14px] text-mute">Email</span>
        <input className="field" name="email" type="email" autoComplete="email" required />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[14px] text-mute">Business name</span>
        <input ref={business} className="field" name="business" autoComplete="organization" required />
      </label>
      <details className="group sm:col-span-2">
        <summary className="inline-flex min-h-11 cursor-pointer items-center text-[15px] font-[600] underline decoration-violet/40 underline-offset-4">Add details (optional)</summary>
        <div className="mt-2 grid gap-4">
          <label className="block">
            <span className="mb-1.5 block text-[14px] text-mute">Current website (if you have one)</span>
            <input className="field" name="website" inputMode="url" placeholder="yourbusiness.com" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[14px] text-mute">Anything I should know?</span>
            <textarea className="field min-h-28 resize-y" name="message" rows={4} placeholder={interest ? 'What you do, and what you have in mind.' : "What you do, what you'd like the site to do, anything you don't like about your current one."} />
          </label>
        </div>
      </details>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14px] text-mute" role={state === 'error' ? 'alert' : undefined}>
          {state === 'error' ? <span className="text-lilac">That didn't go through. Please try again, or email <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.</span> : 'No cost and no obligation. I reply by email.'}
        </p>
        <button type="submit" disabled={state === 'sending'} className="btn btn-main disabled:opacity-60">
          {state === 'sending' ? 'Sending…' : 'Send'}
        </button>
      </div>
    </form>
  );
}
