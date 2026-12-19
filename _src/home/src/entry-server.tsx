import { renderToString } from 'react-dom/server';
import { shell } from './shell';
import Home from './pages/Home';

/** Build-time only: the front page as HTML, for scripts/prerender.mjs. */
export function renderHome(): string {
  return renderToString(shell(<Home />));
}
