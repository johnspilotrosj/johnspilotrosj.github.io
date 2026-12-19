import type { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/standard.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './index.css';
import { shell } from './shell';

/** Every page boots the same way. The front page arrives with its content already in the
 *  HTML (written at build time by scripts/prerender.mjs, so search engines and link previews
 *  can read it without running script); there React takes over that markup instead of redrawing it. */
export function mount(page: ReactNode) {
  const root = document.getElementById('root')!;
  if (root.hasChildNodes()) hydrateRoot(root, shell(page));
  else createRoot(root).render(shell(page));
}
