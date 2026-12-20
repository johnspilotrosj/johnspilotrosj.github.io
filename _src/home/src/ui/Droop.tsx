import { useId } from 'react';

/**
 * The green header sags into the white page below it in a row of humps of uneven depth.
 * John's rulings, all 2026-12-19, newest last (the newest wins):
 *  - "remove the purple from the color change": green meets white directly, no purple here.
 *  - "it shouldnt be so many curves ... 1-2 soft humps. thats it" (two wide soft sags), then, on
 *    seeing that: "up higher and the curves should be sharper and more of them". So now: five
 *    steep sags across a desktop (two on a phone, which shows the middle half), pointed rather
 *    than rounded tips, a light blur so the edge reads crisp, and the tops of the edge sit higher.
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
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <g filter={`url(#${id})`}>
          {/* green: five steep sags of different depth; short curve handles (0.35 of each span) bring the tips to soft points */}
          <path className="droop-green" d="M-150,-120 L-150,80 C-84,80 -26,215 40,215 C103,215 157,70 220,70 C272,70 318,165 370,165 C422,165 468,62 520,62 C572,62 618,230 670,230 C722,230 768,75 820,75 C872,75 918,180 970,180 C1022,180 1068,66 1120,66 C1162,66 1198,220 1240,220 C1278,220 1312,78 1350,78 L1350,-120 Z" />
        </g>
      </svg>
    </div>
  );
}
