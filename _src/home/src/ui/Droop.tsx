import { useId } from 'react';

/**
 * The green header sags into the white page below it: no hard line, a soft edge,
 * and deeper in some places than others, with purple glowing in the gaps.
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
          {/* purple: sits under the green and droops less far, so it glows in the gaps while the green meets the white on its own */}
          <path className="droop-violet" d="M-150,-120 L-150,120 C-96,120 -82,176 30,176 C129,176 142,120 190,120 C265,120 285,196 440,196 C620,196 643,120 730,120 C782,120 796,176 905,176 C970,176 978,130 1010,130 C1038,130 1046,172 1105,172 C1189,172 1200,120 1240,120 C1273,120 1282,150 1350,150 L1350,-120 Z" />
          {/* green: wide, heavy bottoms and tight tops; some droops hang far lower than others (outline from tools: T = top, B = bottom) */}
          <path className="droop-green" d="M-150,-120 L-150,170 C-38,170 -24,96 30,96 C78,96 91,226 190,226 C283,226 295,112 340,112 C373,112 382,152 450,152 C509,152 516,90 545,90 C600,90 615,232 730,232 C838,232 852,118 905,118 C936,118 945,186 1010,186 C1069,186 1076,98 1105,98 C1146,98 1156,214 1240,214 C1308,214 1317,130 1350,130 L1350,-120 Z" />
        </g>
      </svg>
    </div>
  );
}
