import { useId } from 'react';

/**
 * The green header sags into the white page below it: no hard line, a soft edge,
 * in two soft humps of different depth and nothing busier (John, 2026-12-19: "it shouldnt
 * be so many curves ... 1-2 soft humps. thats it"). Green meets white directly: no purple in
 * the change of color (John, 2026-12-19: "remove the purple from the color change").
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
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <g filter={`url(#${id})`}>
          {/* green: two wide, soft sags, the left one deeper. On a phone only the middle half shows, so it reads as one hump. */}
          <path className="droop-green" d="M-150,-120 L-150,105 C30,105 150,215 330,215 C510,215 560,110 700,110 C820,110 860,172 980,172 C1110,172 1200,105 1350,105 L1350,-120 Z" />
        </g>
      </svg>
    </div>
  );
}
