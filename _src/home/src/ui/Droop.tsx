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
 *    Seven narrow waves got: "less of them and they should be bigger". Four wide, tall, round
 *    waves (with a deeper `--wash` in index.css for the height) then got "less": three now.
 *    Two was too few when it was soft and shallow; seven and four were too many.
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
          {/* green: three big sags of different depth across a desktop (one and a bit on a phone). Handles are half of each span, so every tip is a round curve, never a point. */}
          <path className="droop-green" d="M-150,-120 L-150,75 C-10,75 -10,240 130,240 C230,240 230,65 330,65 C435,65 435,195 540,195 C640,195 640,72 740,72 C845,72 845,255 950,255 C1050,255 1050,62 1150,62 C1250,62 1250,200 1350,200 L1350,-120 Z" />
        </g>
      </svg>
    </div>
  );
}
