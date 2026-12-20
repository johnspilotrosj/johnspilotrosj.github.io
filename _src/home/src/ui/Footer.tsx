import { useEffect, useState } from 'react';
import { EMAIL, PHONE, PHONE_TEL, PLACE } from '../contact';

declare const __BUILD_YEAR__: number;

/** Starts as the build year (so the built HTML and the browser agree), then the real one. */
function Year() {
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-[14px] text-mute md:flex-row md:items-center md:justify-between md:px-8">
        <p>© <Year /> John Spilotros · Websites for small businesses · {PLACE}</p>
        <ul className="flex flex-wrap items-center gap-1">
          <li><a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-chalk">{EMAIL}</a></li>
          <li><a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-11 items-center whitespace-nowrap px-2 transition-colors hover:text-chalk">{PHONE}</a></li>
          <li><a href="/about/" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-chalk">About</a></li>
          <li><a href="/portal/" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-chalk">Client portal</a></li>
 <li><a href="/privacy/" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-chalk">Privacy</a></li>
          <li><a href="/terms/" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-chalk">Terms</a></li>
          <li><a href="/pay/" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-chalk">Pay</a></li>
          <li><a href="/crm/" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-chalk">Owner</a></li>
        </ul>
      </div>
    </footer>
  );
}
