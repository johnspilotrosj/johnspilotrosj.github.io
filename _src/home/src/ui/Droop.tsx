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
 *    Seven narrow waves got: "less of them and they should be bigger". So: four wide, tall, round
 *    waves, and a deeper `--wash` (index.css) to give them the height.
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
          {/* green: four big sags of different depth across a desktop (two on a phone). Handles are half of each span, so every tip is a round curve, never a point. */}
          <path className="droop-green" d="M-150,-120 L-150,70 C-65,70 -65,240 20,240 C105,240 105,65 190,65 C275,65 275,195 360,195 C445,195 445,75 530,75 C615,75 615,255 700,255 C785,255 785,62 870,62 C955,62 955,205 1040,205 C1125,205 1125,72 1210,72 C1280,72 1280,235 1350,235 L1350,-120 Z" />
        </g>
      </svg>
    </div>
  );
}
