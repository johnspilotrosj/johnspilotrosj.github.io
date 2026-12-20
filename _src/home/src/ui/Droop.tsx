import { useId } from 'react';

/**
 * The green header sags into the white page below it in a row of humps of uneven depth.
 * John's rulings, all 2026-12-19, newest last (the newest wins):
 *  - "remove the purple from the color change": green meets white directly, no purple here.
 *  - "it shouldnt be so many curves ... 1-2 soft humps. thats it" (two wide soft sags), then, on
 *    seeing that: "up higher and the curves should be sharper and more of them". So now: five
 *    steep sags across a desktop (two on a phone, which shows the middle half), pointed rather
 *    than rounded tips, and the tops of the edge sit higher. Then "sharper" (I drew near-points: wrong) and
 *    "sharper with actual curvers": round tips, but tight ones, so the waves are narrow and tall;
 *    the blur stays almost gone (2) so the line is crisp. Never points or zigzags.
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
          {/* green: seven narrow, deep sags of different depth. Handles are half of each span, so every tip is a round curve (never a point); the tightness comes from the waves being narrow and tall. */}
          <path className="droop-green" d="M-150,-120 L-150,75 C-98,75 -97,200 -45,200 C7,200 8,68 60,68 C112,68 113,170 165,170 C217,170 218,62 270,62 C322,62 323,225 375,225 C427,225 428,78 480,78 C532,78 533,180 585,180 C637,180 638,65 690,65 C742,65 743,215 795,215 C847,215 848,72 900,72 C952,72 953,165 1005,165 C1057,165 1058,62 1110,62 C1162,62 1163,220 1215,220 C1283,220 1282,75 1350,75 L1350,-120 Z" />
        </g>
      </svg>
    </div>
  );
}
