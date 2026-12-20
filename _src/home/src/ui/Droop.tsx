import { useId, type CSSProperties } from 'react';

/**
 * Where the green header ends and the white page begins. No line and no humps: the green
 * breaks up into the white like cloud, with a few small specks drifting slowly through it.
 *
 * John's rulings on this edge, all 2026-12-19, newest last (the newest wins):
 *  - "remove the purple from the color change": no purple here.
 *  - Soft droops, then waves of every count and sharpness (2, 5, 7, 4, 3), were all tried
 *    and all replaced. Don't bring humps, waves, points or zigzags back.
 *  - "remove the humls makee it look cloudy in between" + "with moving particle effects that
 *    arent overwhelming": what this file draws now.
 *
 * How: a green band that fades out downwards is broken up by cloud-shaped noise (SVG
 * feTurbulence), then softened. The specks are plain CSS animations (index.css, .droop-mote);
 * they are hidden for visitors who ask for reduced motion, and every other one is dropped
 * on a narrow screen. Their positions are fixed numbers, not random, because the front page
 * is drawn once at build time and again in the browser and the two must match.
 *
 * Put it last inside a `.wash` section; the page content after it sits on top
 * (the section's parent needs `isolate`). `flip` mirrors it so pages differ.
 */

type Mote = { x: number; y: number; size: number; dx: number; dy: number; dur: number; delay: number; light?: boolean };

/* x, y: start, in % of the band. dx, dy: drift in px over one pass. dur, delay: seconds
   (negative delay = already mid-flight when the page opens). light = sand, for the green part. */
const MOTES: Mote[] = [
  { x: 4, y: 22, size: 5, dx: 46, dy: -18, dur: 19, delay: -3, light: true },
  { x: 11, y: 58, size: 4, dx: -30, dy: -34, dur: 23, delay: -11 },
  { x: 19, y: 34, size: 6, dx: 38, dy: 22, dur: 26, delay: -7, light: true },
  { x: 27, y: 70, size: 3, dx: 26, dy: -40, dur: 17, delay: -2 },
  { x: 34, y: 18, size: 4, dx: -42, dy: 16, dur: 21, delay: -15, light: true },
  { x: 41, y: 52, size: 6, dx: 34, dy: -26, dur: 28, delay: -9 },
  { x: 48, y: 30, size: 3, dx: -24, dy: -20, dur: 18, delay: -5, light: true },
  { x: 55, y: 66, size: 5, dx: -36, dy: -30, dur: 24, delay: -13 },
  { x: 62, y: 24, size: 5, dx: 40, dy: 20, dur: 22, delay: -1, light: true },
  { x: 69, y: 56, size: 4, dx: 28, dy: -36, dur: 20, delay: -17 },
  { x: 76, y: 38, size: 6, dx: -44, dy: -14, dur: 27, delay: -6, light: true },
  { x: 83, y: 72, size: 3, dx: -22, dy: -38, dur: 16, delay: -10 },
  { x: 90, y: 20, size: 4, dx: 32, dy: 24, dur: 25, delay: -4, light: true },
  { x: 96, y: 60, size: 5, dx: -34, dy: -28, dur: 21, delay: -14 },
];

export default function Droop({ flip = false }: { flip?: boolean }) {
  const id = `droop${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <div className="droop" aria-hidden="true">
      <svg viewBox="0 0 1200 320" preserveAspectRatio="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        <defs>
          {/* solid down to y=70, gone by y=270: the cloud forms in between */}
          <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1="70" x2="0" y2="270">
            <stop offset="0" stopColor="#000" stopOpacity="1" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <filter id={id} x="-200" y="-160" width="1600" height="640" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.005 0.012" numOctaves="4" seed="11" result="noise" />
            {/* fade + (noise - 0.5): the noise pushes the fade up in some places and down in others */}
            <feComposite in="SourceAlpha" in2="noise" operator="arithmetic" k1="0" k2="1" k3="1" k4="-0.5" result="mix" />
            {/* contrast: full green above the band, nothing below it, cloud shapes inside it */}
            <feComponentTransfer in="mix" result="shaped">
              <feFuncA type="linear" slope="4" intercept="-1.4" />
            </feComponentTransfer>
            <feGaussianBlur in="shaped" stdDeviation="5" result="soft" />
            <feFlood floodColor="#1f3d2b" result="green" />
            <feComposite in="green" in2="soft" operator="in" />
          </filter>
        </defs>
        <rect x="-150" y="-120" width="1500" height="440" fill={`url(#${id}g)`} filter={`url(#${id})`} />
      </svg>
      {MOTES.map((m, i) => (
        <span
          key={i}
          className={m.light ? 'droop-mote droop-mote-light' : 'droop-mote'}
          style={{
            left: `${m.x}%`, top: `${m.y}%`, width: m.size, height: m.size,
            '--dx': `${m.dx}px`, '--dy': `${m.dy}px`, animationDuration: `${m.dur}s`, animationDelay: `${m.delay}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
