// The Dirty Shame Saloon & Restaurant: concept site effects (shared by every page)
// Lenis (smooth scroll) · anime.js (neon power-on, split text, map route draw, show-date flips)
// Motion (scroll-linked ridge parallax, in-view reveals, menu scroll-spy)
// Every block checks that its element is on the current page.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
// ?capture: lay the page out for a single tall screenshot (used to make preview images).
const capParam = params.get('capture');
const capture = capParam !== null;
if (capture) root.classList.add('capture');
if (capParam === 'mobile') root.classList.add('mobile-cap');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ------------------------------------------------------------------
   1. Plain behaviors: work even if the effect libraries never load
------------------------------------------------------------------ */
const header = $('[data-header]');
const menuBtn = $('[data-menu-btn]');
const mobileMenu = $('[data-mobile-menu]');
const hero = $('.hero');

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  mobileMenu.hidden = !open;
  if (open) header.classList.add('is-scrolled');
  else onScroll();
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', mobileMenu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.hidden) setMenu(false); });

// Header: clear over the night sky, smoked glass after, tucks away while scrolling down.
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const menuOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  header.classList.toggle('is-scrolled', y > 40 || menuOpen);
  const goingDown = y > lastY + 2;
  const goingUp = y < lastY - 2;
  if (!menuOpen && goingDown && y > 520) header.classList.add('is-hidden');
  if (goingUp || y < 520) header.classList.remove('is-hidden');
  lastY = y;
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Concept tag (hidden for the rest of the visit once closed)
const concept = $('[data-concept]');
if (concept) {
  if (sessionStorage.getItem('concept-hidden')) concept.hidden = true;
  $('[data-concept-close]', concept).addEventListener('click', () => {
    concept.hidden = true;
    sessionStorage.setItem('concept-hidden', '1');
  });
}

// Hours table: highlight today's row.
const today = new Date().getDay(); // 0 = Sunday
$$('[data-day]').forEach((row) => { if (Number(row.dataset.day) === today) row.classList.add('is-today'); });

/* ------------------------------------------------------------------
   2. Neon sign: wrap each letter so it can buzz (works without libraries)
------------------------------------------------------------------ */
const neon = $('[data-neon]');
let neonChars = [];
if (neon) {
  const label = neon.textContent.replace(/\s+/g, ' ').trim();
  neon.setAttribute('aria-label', label);
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        [...child.textContent].forEach((ch) => {
          if (/\s/.test(ch)) { frag.append(ch); return; }
          const span = document.createElement('span');
          span.className = 'char';
          span.setAttribute('aria-hidden', 'true');
          span.textContent = ch;
          frag.append(span);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child);
    });
  };
  walk(neon);
  neonChars = $$('.char', neon);
}

// Power-on: letters stutter on one after another, then one letter keeps a loose wire.
function neonPowerOn() {
  if (!neonChars.length) return;
  neonChars.forEach((c) => c.classList.add('is-off'));
  neonChars.forEach((c, i) => {
    const base = 260 + i * 95;
    const flick = [0, 60, 110, 190, 240];
    flick.forEach((t, k) => setTimeout(() => c.classList.toggle('is-off', k % 2 === 1), base + t));
  });
  const done = 260 + neonChars.length * 95 + 320;
  const looseAt = Number(neon.dataset.neonLoose || 0); // which letter has the loose wire
  const loose = neonChars[Math.min(looseAt, neonChars.length - 1)];
  const buzz = () => {
    const pattern = [0, 70, 120, 200];
    pattern.forEach((t, k) => setTimeout(() => loose.classList.toggle('is-off', k % 2 === 0), t));
    setTimeout(buzz, 3800 + Math.random() * 4200);
  };
  setTimeout(buzz, done + 1800);
}

/* ------------------------------------------------------------------
   3. Effects: Lenis + anime.js + Motion
------------------------------------------------------------------ */
function showStatic() {
  root.classList.remove('fx');
  $$('.reveal').forEach((el) => el.classList.add('is-in'));
}

if (reduce || capture) {
  showStatic();
} else {
  root.classList.add('fx');
  neonPowerOn();
  try {
    const [anime, motion, lenisMod] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/animejs@5.0.1/+esm'),
      import('https://cdn.jsdelivr.net/npm/motion@15.0.3/+esm'),
      import('https://cdn.jsdelivr.net/npm/lenis@1.3.30/+esm'),
    ]);
    startEffects(anime, motion, lenisMod.default);
    root.classList.add('lenis-ready');
  } catch (err) {
    console.warn('Effects unavailable, showing the static page.', err);
    showStatic();
  }
}

function startEffects(anime, motion, Lenis) {
  const { animate: aAnimate, stagger, splitText, createDrawable } = anime;
  const { animate, scroll, inView } = motion;

  /* Smooth scrolling; in-page links glide (offsets come from scroll-padding/scroll-margin) */
  const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true });
  window.__lenis = lenis;

  /* Hero: ridges, barn and moon drift at different depths as you scroll */
  if (hero) {
    const layers = [
      ['[data-depth="far"]', 60],
      ['[data-depth="mid"]', 34],
      ['[data-depth="near"]', 12],
    ];
    layers.forEach(([sel, px]) => {
      const el = $(sel, hero);
      if (el) scroll(animate(el, { y: [0, px] }, { ease: 'linear' }), { target: hero, offset: ['start start', 'end start'] });
    });
    const moon = $('.moon', hero);
    if (moon) scroll(animate(moon, { y: [0, 120] }, { ease: 'linear' }), { target: hero, offset: ['start start', 'end start'] });
    const copy = $('.hero-inner', hero);
    if (copy) scroll(animate(copy, { y: [0, -60], opacity: [1, 0.2] }, { ease: 'linear' }), { target: hero, offset: ['start start', 'end start'] });
  }

  /* Page titles: words rise in (anime.js splitText) */
  const title = $('[data-split]');
  if (title) {
    const split = splitText(title, { words: { wrap: 'clip', class: 'word' }, accessible: true });
    aAnimate(split.words, { y: ['110%', '0%'], duration: 900, delay: stagger(70, { start: 150 }), ease: 'outExpo' });
  }

  /* Section reveals (Motion inView) */
  inView('.reveal', (el) => {
    const siblings = $$('.reveal', el.parentElement);
    const i = Math.max(0, siblings.indexOf(el));
    animate(el, { opacity: [0, 1], y: [26, 0] }, { duration: 0.8, delay: Math.min(i, 4) * 0.08, ease: [0.22, 1, 0.36, 1] })
      .then(() => el.classList.add('is-in'));
  }, { margin: '0px 0px -12% 0px' });

  /* Show dates flip down like a marquee board */
  const shows = $$('.show-date');
  if (shows.length) {
    shows.forEach((d) => { d.style.opacity = '0'; });
    inView(shows[0].closest('.shows'), () => {
      aAnimate(shows, { rotateX: [-90, 0], opacity: [0, 1], duration: 700, delay: stagger(110), ease: 'outBack(1.4)' });
    }, { margin: '0px 0px -15% 0px' });
  }

  /* Route map: the road draws itself, then the pins drop */
  const road = $('[data-road]');
  if (road) {
    const [drawable] = createDrawable(road);
    drawable.setAttribute('draw', '0 0');
    const pins = $$('.map .pin');
    pins.forEach((p) => { p.style.opacity = '0'; });
    inView(road.closest('.map'), () => {
      aAnimate(drawable, { draw: ['0 0', '0 1'], duration: 2200, ease: 'inOutQuad' });
      aAnimate(pins, { opacity: [0, 1], scale: [0.4, 1], duration: 600, delay: stagger(300, { start: 200 }), ease: 'outBack(2)' });
    }, { margin: '0px 0px -20% 0px' });
  }

  /* Menu: category scroll-spy */
  const menuLinks = $$('[data-menu-nav] a');
  if (menuLinks.length) {
    const setActive = (id) => menuLinks.forEach((a) => {
      const on = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('is-active', on);
      if (on && a.parentElement.scrollWidth > a.parentElement.clientWidth) {
        a.parentElement.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
      }
    });
    $$('.menu-sec').forEach((sec) => inView(sec, () => setActive(sec.id), { margin: '-35% 0px -60% 0px' }));
  }

  /* Arriving with a #hash: land on it once fonts and layout settle */
  if (location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      let settled = false;
      const go = () => { if (!settled) lenis.scrollTo(target, { immediate: true, force: true }); };
      const ro = new ResizeObserver(go);
      ro.observe(document.body);
      const stop = () => { settled = true; ro.disconnect(); };
      ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, stop, { once: true, passive: true }));
      setTimeout(stop, 2500);
    }
  }
}
