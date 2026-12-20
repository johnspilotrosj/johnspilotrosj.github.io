import { useId } from 'react';

/**
 * The green header sags into the white page below it in a row of humps of uneven depth.
 * John's rulings, all 2026-12-19, newest last (the newest wins):
 *  - "remove the purple from the color change": green meets white directly, no purple here.
 *  - "it shouldnt be so many curves ... 1-2 soft humps. thats it" (two wide soft sags), then, on
 *    seeing that: "up higher and the curves should be sharper and more of them". So now: five
 *    steep sags across a desktop (two on a phone, which shows the middle half), pointed rather
 *    than rounded tips, and the tops of the edge sit higher. Then just "sharper": the tips are
 *    now near-points and the blur is almost gone (2), so the line is crisp.
 * Put it last inside a `.wash` section; the page content after it sits on top
 * (the section's parent needs `isolate`). `flip` mirrors it so pages differ.
 */
export default function Droop({ flip = false }: { flip?: boolean }) {
  const id = `droop${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <div className="droop" aria-hidden="true">
      <svg viewBox="0 0 1200 320" preserveAspectRatio="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        <defs>
          <filter id={id} x="-200" y="-160" width="1600" height="640" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>
        <g filter={`url(#${id})`}>
          {/* green: five steep sags of different depth; very short curve handles (0.15 of each span) make each tip a point, not a round bottom */}
          <path className="droop-green" d="M-150,-120 L-150,80 C-122,80 12,215 40,215 C67,215 193,70 220,70 C242,70 348,165 370,165 C392,165 498,62 520,62 C542,62 648,230 670,230 C692,230 798,75 820,75 C842,75 948,180 970,180 C992,180 1098,66 1120,66 C1138,66 1222,220 1240,220 C1256,220 1334,78 1350,78 L1350,-120 Z" />
        </g>
      </svg>
    </div>
  );
}
