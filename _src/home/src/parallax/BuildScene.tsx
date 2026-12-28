import { useState } from 'react';
import { Rise } from './base';

/* The process as four steps to click; the example site beside them changes with the step. Nothing is tied to scrolling. */
const STEPS = [
  { t: 'We build it first', b: 'A working version of your site, made from your real hours, services and photos.', paid: '$0' },
  { t: 'You change anything', b: 'Colors, wording, photos, pages. We go back and forth until it feels like yours.', paid: '$0' },
  { t: 'You approve it, then pay', b: '$950, one time, and only after you’ve said the finished site is right.', paid: '$950' },
  { t: 'It goes live', b: 'On your own domain, in your name, with no contract.', paid: '$950' },
];

function Site({ step }: { step: number }) {
  return (
    <div className="site" data-step={step} aria-hidden="true">
      <div className="bar"><i /><i /><i /><b className="url">{step === 3 ? 'yourbusiness.com' : 'your free mockup'}</b><em className="on-3">Live</em></div>
      <div className="canvas">
        <div className="s-nav"><strong>Your Business</strong><span>Menu</span><span>Hours</span><u>Call</u></div>
        <div className="s-head">Good food, right on Main</div>
        <div className="s-text">Open daily for breakfast and lunch.</div>
        <div className="s-btn">See the menu</div>
        <div className="s-pic"><Cup /></div>
        <div className="note on-1">Can the button be coral?</div>
        <div className="stamp on-2">Approved</div>
      </div>
    </div>
  );
}
const Cup = () => <svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice"><circle cx="150" cy="36" r="20" fill="#ff6b5b" /><path d="M-100 110h400v200h-400z" fill="#0d1730" /><path d="M52 62h78v34a26 26 0 0 1-26 26H78a26 26 0 0 1-26-26z" fill="#f4ede0" /><path d="M130 70h10a14 14 0 0 1 0 28h-10" fill="none" stroke="#f4ede0" strokeWidth="8" /><path d="M76 50c-7-9 7-14 0-24M96 50c-7-9 7-14 0-24" fill="none" stroke="#f4ede0" strokeWidth="4" strokeLinecap="round" /></svg>;

export default function BuildScene() {
  const [step, setStep] = useState(0);
  return (
    <section className="build" id="how">
      <Rise>How it works</Rise>
      <div className="stage">
        <ol>{STEPS.map((s, i) => (
          <li key={s.t}><button aria-pressed={step === i} onClick={() => setStep(i)}><strong>{s.t}</strong><span>{s.b}</span><span className="paid">Paid so far <b>{s.paid}</b></span></button></li>
        ))}</ol>
        <Site step={step} />
      </div>
    </section>
  );
}
