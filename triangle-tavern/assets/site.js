// Triangle Tavern ("The T"): concept site effects (shared by every page)
// Lenis (smooth scroll) · anime.js (title words rise, the rack draws in and the balls drop on the felt)
// Motion (in-view reveals, hero copy easing away on scroll). The hero background itself stays still.
// Every block checks that its element is on the current page.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
// ?capture: lay the page out for a single tall screenshot (used to make preview images).
const capture = params.get('capture') !== null;
if (capture) root.classList.add('capture');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ------------------------------------------------------------------
   1. Plain behaviors: work even if the effect libraries never load
------------------------------------------------------------------ */
const header = $('[data-header]');
const menuBtn = $('[data-menu-btn]');
const mobileMenu = $('[data-mobile-menu]');

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  mobileMenu.hidden = !open;
  if (open) header.classList.add('is-scrolled');
  else onScroll();
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.hidden) setMenu(false); });

// Header: clear over the hero, smoked glass after, tucks away while scrolling down.
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const menuOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  header.classList.toggle('is-scrolled', y > 40 || menuOpen);
  if (!menuOpen && y > lastY + 2 && y > 560) header.classList.add('is-hidden');
  if (y < lastY - 2 || y < 560) header.classList.remove('is-hidden');
  lastY = y;
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Concept tag (hidden for the rest of the visit once closed)
const concept = $('[data-concept]');
if (concept) {
  if (sessionStorage.getItem('tt-concept-hidden')) concept.hidden = true;
  $('[data-concept-close]', concept).addEventListener('click', () => {
    concept.hidden = true;
    sessionStorage.setItem('tt-concept-hidden', '1');
  });
}

// Hours table: highlight today's row.
const today = new Date().getDay(); // 0 = Sunday
$$('[data-day]').forEach((row) => { if (Number(row.dataset.day) === today) row.classList.add('is-today'); });

// Ticker: repeat the line once so the loop is seamless.
const ticker = $('[data-ticker]');
if (ticker) {
  [...ticker.children].forEach((n) => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); ticker.append(c); });
}

/* ------------------------------------------------------------------
   2. Effects: Lenis + anime.js + Motion
------------------------------------------------------------------ */
function showStatic() {
  root.classList.remove('fx');
  $$('.reveal').forEach((el) => el.classList.add('is-in'));
}

if (reduce || capture) {
  showStatic();
} else {
  root.classList.add('fx');
  const t0 = performance.now();
  try {
    const [anime, motion, lenisMod] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/animejs@5.0.1/+esm'),
      import('https://cdn.jsdelivr.net/npm/motion@15.0.3/+esm'),
      import('https://cdn.jsdelivr.net/npm/lenis@1.3.30/+esm'),
    ]);
    // If the libraries arrive late (slow connection), the visitor has already seen the page: skip the intro moves.
    startEffects(anime, motion, lenisMod.default, performance.now() - t0 < 1400);
    root.classList.add('lenis-ready');
  } catch (err) {
    console.warn('Effects unavailable, showing the static page.', err);
    showStatic();
  }
}

function startEffects(anime, motion, Lenis, intro = true) {
  const { animate: aAnimate, stagger, splitText, createDrawable } = anime;
  const { animate, scroll, inView } = motion;

  const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true });
  window.__lenis = lenis;

  /* Title words rise in */
  const title = $('[data-split]');
  if (title && intro) {
    const split = splitText(title, { words: { wrap: 'clip', class: 'word' }, accessible: true });
    aAnimate(split.words, { y: ['110%', '0%'], duration: 900, delay: stagger(70, { start: 120 }), ease: 'outExpo' });
  }

  /* Hero copy eases back as you scroll on (the building behind it stays put) */
  const hero = $('.hero');
  const copy = hero && $('.hero-copy', hero);
  if (copy) scroll(animate(copy, { y: [0, -40], opacity: [1, 0.35] }, { ease: 'linear' }), { target: hero, offset: ['start start', 'end start'] });

  /* Pool section: when the felt comes into view, the brass rack draws itself and the balls drop in */
  const rack = $('.felt .rack');
  if (rack) {
    const tri = $('[data-tri]', rack);
    const drops = $$('.ball-drop', rack);
    const [drawable] = createDrawable(tri);
    drawable.setAttribute('draw', '0 0');
    drops.forEach((d) => { d.style.opacity = '0'; });
    inView(rack, () => {
      aAnimate(drawable, { draw: ['0 0', '0 1'], duration: 1100, ease: 'inOutQuad' });
      aAnimate(drops, { y: [-200, 0], opacity: [0, 1], duration: 850, delay: stagger(50, { start: 450 }), ease: 'outBounce' });
    }, { amount: 0.45 });
  }

  /* Section reveals */
  inView('.reveal', (el) => {
    const siblings = $$('.reveal', el.parentElement);
    const i = Math.max(0, siblings.indexOf(el));
    animate(el, { opacity: [0, 1], y: [26, 0] }, { duration: 0.8, delay: Math.min(i, 4) * 0.08, ease: [0.22, 1, 0.36, 1] })
      .then(() => el.classList.add('is-in'));
  }, { margin: '0px 0px -12% 0px' });

  /* Event date blocks flip down like a marquee board */
  const dates = $$('.event-date, .poster-date');
  if (dates.length) {
    dates.forEach((d) => { d.style.opacity = '0'; });
    dates.forEach((d) => inView(d, () => {
      aAnimate(d, { rotateX: [-90, 0], opacity: [0, 1], duration: 700, ease: 'outBack(1.4)' });
    }, { margin: '0px 0px -10% 0px' }));
  }

  /* Arriving with a #hash: land on it once fonts and layout settle */
  if (location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      let settled = false;
      const go = () => { if (!settled) lenis.scrollTo(target, { immediate: true, force: true, offset: -90 }); };
      const ro = new ResizeObserver(go);
      ro.observe(document.body);
      const stop = () => { settled = true; ro.disconnect(); };
      ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, stop, { once: true, passive: true }));
      setTimeout(stop, 2500);
    }
  }
}
