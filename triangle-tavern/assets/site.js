// Triangle Tavern ("The T"): concept site effects (shared by every page)
// Lenis (smooth scroll) · anime.js (triangle draws in, balls rack up, title words rise)
// Motion (scroll-linked "break" of the rack, 9-ball roll, in-view reveals)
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
// Color options: the owner can try the schemes; the choice carries across the three pages.
const colorBtns = $$('[data-colors-btn]');
function setColors(name, save) {
  root.dataset.colors = name;
  colorBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.colorsBtn === name)));
  if (save) { try { localStorage.setItem('tt-colors', name); } catch (e) { /* private mode */ } }
}
if (colorBtns.length) {
  setColors(root.dataset.colors || 'white', false);
  colorBtns.forEach((b) => b.addEventListener('click', () => setColors(b.dataset.colorsBtn, true)));
}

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
   2. Neon "the T": letters stutter on, then one letter keeps a loose wire
------------------------------------------------------------------ */
const neon = $('[data-neon]');
let neonChars = [];
if (neon) {
  const label = neon.textContent.trim();
  neon.setAttribute('aria-label', label);
  neon.textContent = '';
  [...label].forEach((ch) => {
    if (ch === ' ') { neon.append(' '); return; }
    const s = document.createElement('span');
    s.className = 'char';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = ch;
    neon.append(s);
  });
  neonChars = $$('.char', neon);
}
function neonPowerOn() {
  if (!neonChars.length) return;
  neonChars.forEach((c) => c.classList.add('is-off'));
  neonChars.forEach((c, i) => {
    const base = 1500 + i * 140;
    [0, 70, 130, 220, 300].forEach((t, k) => setTimeout(() => c.classList.toggle('is-off', k % 2 === 1), base + t));
  });
  const loose = neonChars[neonChars.length - 1]; // the T itself
  const buzz = () => {
    [0, 80, 140, 230].forEach((t, k) => setTimeout(() => loose.classList.toggle('is-off', k % 2 === 0), t));
    setTimeout(buzz, 4200 + Math.random() * 5000);
  };
  setTimeout(buzz, 4200);
}

/* ------------------------------------------------------------------
   3. Snow outside (canvas, no library). "It may be snowing and blowing..."
------------------------------------------------------------------ */
function startSnow(canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, flakes = [], running = true, wind = 0;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(140, (w * h) / 9000));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 2.1,
      vy: .35 + Math.random() * .9, sway: Math.random() * Math.PI * 2, a: .25 + Math.random() * .6,
    }));
  };
  resize();
  addEventListener('resize', resize);
  new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) requestAnimationFrame(tick); }).observe(canvas);
  let t = 0;
  function tick() {
    if (!running) return;
    t += 0.008;
    wind = Math.sin(t) * .6 + .5;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.sway += 0.02;
      f.x += Math.sin(f.sway) * .35 + wind * f.r * .35;
      f.y += f.vy * (0.7 + f.r * .25);
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      if (f.x > w + 4) f.x = -4;
      ctx.globalAlpha = f.a;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = '#eaf4ff'; ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ------------------------------------------------------------------
   4. Effects: Lenis + anime.js + Motion
------------------------------------------------------------------ */
function showStatic() {
  root.classList.remove('fx');
  $$('.reveal').forEach((el) => el.classList.add('is-in'));
}

if (reduce || capture) {
  showStatic();
} else {
  root.classList.add('fx');
  $$('[data-snow]').forEach(startSnow);
  neonPowerOn();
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

  /* Hero rack: the triangle draws itself, then the balls drop into the rack */
  const tri = $('[data-tri]');
  const drops = $$('.ball-drop');
  if (tri && intro) {
    const [drawable] = createDrawable(tri);
    drawable.setAttribute('draw', '0 0');
    aAnimate(drawable, { draw: ['0 0', '0 1'], duration: 1300, delay: 250, ease: 'inOutQuad' });
  }
  if (drops.length && intro) {
    drops.forEach((d) => { d.style.opacity = '0'; });
    aAnimate(drops, {
      y: [-240, 0], opacity: [0, 1], duration: 900,
      delay: stagger(55, { start: 700 }), ease: 'outBounce',
    });
  }

  /* Scroll the hero away and the rack breaks: every ball rolls off on its own line */
  const hero = $('.hero');
  if (hero) {
    $$('.ball-spread', hero).forEach((b) => {
      const bx = Number(b.dataset.bx), by = Number(b.dataset.by), spin = Number(b.dataset.spin);
      scroll(animate(b, { x: [0, bx], y: [0, by], rotate: [0, spin] }, { ease: 'linear' }), { target: hero, offset: ['start start', 'end start'] });
    });
    const copy = $('.hero-copy', hero);
    if (copy) scroll(animate(copy, { y: [0, -50], opacity: [1, 0.25] }, { ease: 'linear' }), { target: hero, offset: ['start start', 'end start'] });
  }

  /* Pool section: the 9 ball rolls as you scroll past, the cue draws back */
  const felt = $('.felt');
  if (felt) {
    const nine = $('.nine-ball', felt);
    const cue = $('.cue', felt);
    if (nine) scroll(animate(nine, { rotate: [-40, 200], x: [-60, 50] }, { ease: 'linear' }), { target: felt, offset: ['start end', 'end start'] });
    if (cue) scroll(animate(cue, { x: [60, -30] }, { ease: 'linear' }), { target: felt, offset: ['start end', 'end start'] });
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
