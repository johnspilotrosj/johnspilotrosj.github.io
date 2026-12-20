import { useId } from 'react';

/**
 * Where the green header ends and the white page begins. No line and no humps: the green
 * and the white mix into one soft cloud. Nothing moves in it.
 *
 * John's rulings on this edge, all 2026-12-19, newest last (the newest wins):
 *  - "remove the purple from the color change": no purple here.
 *  - Soft droops, then waves of every count and sharpness (2, 5, 7, 4, 3), were all tried
 *    and all replaced. Don't bring humps, waves, points or zigzags back.
 *  - "remove the humls makee it look cloudy in between" + "with moving particle effects that
 *    arent overwhelming". A first try broke the green into separate wispy streaks: "not likle
 *    that. the colors should mix into a cloud". So: no streaks or patches; the two colors blend
 *    through their in-between shades, unevenly, like cloud. That is what this file draws now.
 *  - "remoeve the dots": the drifting specks are gone. Don't add particles back.
 *
 * How: a green band that fades out downwards is pushed up and down by big slow noise (SVG
 * feTurbulence), then blurred hard so only soft shades are left.
 *
 * Put it last inside a `.wash` section; the page content after it sits on top
 * (the section's parent needs `isolate`). `flip` mirrors it so pages differ.
 */

export default function Droop({ flip = false }: { flip?: boolean }) {
  const id = `droop${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <div className="droop" aria-hidden="true">
      <svg viewBox="0 0 1200 320" preserveAspectRatio="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        <defs>
          {/* solid down to y=60, gone by y=275: the two colors mix in between */}
          <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="275">
            <stop offset="0" stopColor="#000" stopOpacity="1" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <filter id={id} x="-200" y="-160" width="1600" height="640" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            {/* big, slow billows: low frequency, few octaves, so there are no wisps or streaks */}
            <feTurbulence type="fractalNoise" baseFrequency="0.0036 0.0043" numOctaves="3" seed="5" result="noise" />
            {/* fade + (noise - 0.5): the fade reaches further down in some places than others */}
            <feComposite in="SourceAlpha" in2="noise" operator="arithmetic" k1="0" k2="1" k3="0.9" k4="-0.45" result="mix" />
            {/* gentle contrast: full green above the band, none below, and every shade in between inside it */}
            <feComponentTransfer in="mix" result="shaped">
              <feFuncA type="linear" slope="1.9" intercept="-0.45" />
            </feComponentTransfer>
            {/* heavy blur: the green and the white mix through their in-between shades, like one cloud */}
            <feGaussianBlur in="shaped" stdDeviation="13 22" result="soft" />
            <feFlood floodColor="#1f3d2b" result="green" />
            <feComposite in="green" in2="soft" operator="in" />
          </filter>
        </defs>
        <rect x="-150" y="-120" width="1500" height="440" fill={`url(#${id}g)`} filter={`url(#${id})`} />
      </svg>
    </div>
  );
}
