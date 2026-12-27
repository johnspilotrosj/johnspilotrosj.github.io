import type { ReactNode } from 'react';
import * as S from '@bsmnt/scrollytelling';
import { calm, Rise } from './base';

/* The process as one pinned scene (basement.studio's scrollytelling): scrolling builds a website from
   wireframe to live. Replaces a list of steps. Reduced motion gets the finished site and the plain list. */
const STEPS = [
  { t: 'We build it first', b: 'A working version of your site, made from your real hours, services and photos.', paid: '$0' },
  { t: 'You change anything', b: 'Colors, wording, photos, pages. We go back and forth until it feels like yours.', paid: '$0' },
  { t: 'You approve it, then pay', b: '$950, one time, and only after you’ve said the finished site is right.', paid: '$950' },
  { t: 'It goes live', b: 'On your own domain, in your name, with no contract.', paid: '$950' },
];
type Tween = Parameters<typeof S.Animation>[0]['tween'];
const A = ({ t, children }: { t: Tween; children: ReactNode }) => (calm ? <>{children}</> : <S.Animation tween={t as never}>{children}</S.Animation>);
const show = (start: number, from: object = { opacity: 0, y: 24 }) => ({ start, end: start + 6, fromTo: [from, { opacity: 1, y: 0, scale: 1, ease: 'power2.out' }] }) as Tween;

function Site() {
  return (
    <div className="site">
      <div className="bar"><i /><i /><i /><span className="url"><A t={{ start: 80, end: 84, fromTo: [{ y: 0 }, { y: '-50%' }] } as Tween}><span className="urls" data-calm={calm || undefined}><b>your free mockup</b><b>yourbusiness.com</b></span></A></span><A t={show(82, { opacity: 0, scale: 0.6 })}><em>Live</em></A></div>
      <div className="canvas">
        <div className="slot s-nav"><A t={show(4)}><div className="paint"><strong>Your Business</strong><span>Menu</span><span>Hours</span><u>Call</u></div></A></div>
        <div className="slot s-head"><A t={show(9)}><div className="paint">Good food, right on Main.</div></A></div>
        <div className="slot s-text"><A t={show(13)}><div className="paint">Open daily for breakfast and lunch.</div></A></div>
        <div className="slot s-btn"><A t={show(16)}><div className="paint"><span>See the menu</span><A t={{ start: 40, end: 45, fromTo: [{ opacity: 0 }, { opacity: 1 }] } as Tween}><span className="alt">See the menu</span></A></div></A></div>
        <div className="slot s-pic"><A t={show(19)}><div className="paint"><Cup /></div></A></div>
        <A t={[show(31, { opacity: 0, scale: 0.7 }), { start: 48, end: 51, to: { opacity: 0 } }] as Tween}><div className="note" hidden={calm}>Can the button be coral?</div></A>
        <A t={[{ start: 58, end: 64, fromTo: [{ opacity: 0, scale: 2.4, rotate: 14 }, { opacity: 1, scale: 1, rotate: -8, ease: 'power4.in' }] }, { start: 76, end: 79, to: { opacity: 0, scale: 0.8 } }] as Tween}><div className="stamp" hidden={calm}>Approved</div></A>
      </div>
    </div>
  );
}
const Cup = () => <svg viewBox="0 0 200 150" aria-hidden="true"><circle cx="150" cy="36" r="20" fill="#ff6b5b" /><path d="M0 110h200v40H0z" fill="#0d1730" /><path d="M52 62h78v34a26 26 0 0 1-26 26H78a26 26 0 0 1-26-26z" fill="#f4ede0" /><path d="M130 70h10a14 14 0 0 1 0 28h-10" fill="none" stroke="#f4ede0" strokeWidth="8" /><path d="M76 50c-7-9 7-14 0-24M96 50c-7-9 7-14 0-24" fill="none" stroke="#f4ede0" strokeWidth="4" strokeLinecap="round" /></svg>;

export default function BuildScene() {
  if (calm) return (
    <section className="build calm" id="how"><Rise>Watch it get built</Rise><Site /><ol>{STEPS.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.b}</p><p>Paid so far: {s.paid}</p></li>)}</ol></section>
  );
  return (
    <section className="build" id="how" aria-label="How it works">
      <S.Root start="top top" end="bottom bottom" scrub={0.6}>
        <S.Pin childHeight="100svh" pinSpacerHeight="480svh" top={0}>
          <div className="stage">
            <div className="caps">
              {STEPS.map((s, i) => {
                const at = [0, 27, 54, 78][i], out = [24, 51, 75, 0][i];
                const tweens = [i && { start: at, end: at + 4, fromTo: [{ opacity: 0, y: 40 }, { opacity: 1, y: 0 }] }, out && { start: out, end: out + 3, to: { opacity: 0, y: -40 } }].filter(Boolean);
                return <A key={s.t} t={tweens as Tween}><div className="cap"><h2>{s.t}</h2><p>{s.b}</p><p className="paid">Paid so far <b>{s.paid}</b></p></div></A>;
              })}
            </div>
            <Site />
            <div className="track" aria-hidden="true"><A t={{ start: 0, end: 100, fromTo: [{ scaleX: 0 }, { scaleX: 1, ease: 'none' }] } as Tween}><i /></A></div>
          </div>
        </S.Pin>
      </S.Root>
    </section>
  );
}
