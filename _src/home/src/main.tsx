import { mount } from './mount';
import Home from './pages/Home';
mount(<Home />);

/* The page is drawn by script, so the browser's own jump to /#contact (from the portal,
   the pay page, the nav on other pages) fires before that section exists. Jump once it does. */
function jumpToHash(tries = 0) {
  let id = '';
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  if (!id) return;
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  else if (tries < 40) setTimeout(() => jumpToHash(tries + 1), 50);
}
jumpToHash();
addEventListener('load', () => jumpToHash(), { once: true });
