// McCall Accounting & Tax: concept site effects
// Lenis (smooth scroll) · anime.js (split text, scramble, SVG draw, ledger timeline)
// Motion (in-view reveals, scroll-linked progress, springs) · ShaderGradient (hero, see hero-gradient.js)

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// ?capture: lay the page out for a single tall screenshot (used to make preview images).
const capParam = new URLSearchParams(location.search).get('capture');
const capture = capParam !== null;
if (capture) root.classList.add('capture');
if (capParam === 'bottom' || capParam === 'mbottom') root.classList.add('capture-bottom');
if (capParam === 'mtop' || capParam === 'mbottom') root.classList.add('mobile-cap');
if (capParam === 'mobile') root.classList.add('mobile-cap');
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
  header.classList.toggle('menu-open', open);
  if (open) header.classList.add('is-scrolled');
  else onScroll();
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', mobileMenu).forEach(a => a.addEventListener('click', () => setMenu(false)));

// Header: transparent over the hero, paper once past it, tucks away while scrolling down.
const hero = $('.hero');
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const pastHero = y > hero.offsetHeight - 90;
  const menuOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  header.classList.toggle('is-scrolled', pastHero || menuOpen);
  header.classList.toggle('is-solid-dark', y > 40 && !pastHero && !menuOpen);
  const goingDown = y > lastY + 2;
  const goingUp = y < lastY - 2;
  if (!menuOpen && goingDown && y > 520) header.classList.add('is-hidden');
  if (goingUp || y < 520) header.classList.remove('is-hidden');
  lastY = y;
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Contact form (mockup: nothing is sent)
const form = $('[data-form]');
const status = $('[data-form-status]');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  ['name', 'email'].forEach((n) => {
    const input = form.elements[n];
    const valid = input.value.trim() !== '' && (n !== 'email' || /.+@.+\..+/.test(input.value));
    input.setAttribute('aria-invalid', String(!valid));
    if (!valid) ok = false;
  });
  if (!ok) { status.textContent = 'Please add your name and a valid email.'; return; }
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.firstChild.textContent = 'Sending… ';
  setTimeout(() => {
    btn.disabled = false;
    btn.firstChild.textContent = 'Send message ';
    status.textContent = "Thanks! This is a preview, so nothing was sent. On the live site, this goes straight to Melissa's inbox.";
    form.reset();
  }, 900);
});

// Concept tag
const concept = $('[data-concept]');
if (sessionStorage.getItem('concept-hidden')) concept.hidden = true;
$('[data-concept-close]').addEventListener('click', () => {
  concept.hidden = true;
  sessionStorage.setItem('concept-hidden', '1');
});

/* ------------------------------------------------------------------
   2. Seasonal chart geometry (smooth curve through the monthly points)
------------------------------------------------------------------ */
const chartPts = [117, 96, 164, 247, 237, 138, 70, 81, 159, 232, 242, 148].map((y, i) => [40 + i * (920 / 11), y]);
function smoothPath(pts, t = 0.5) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t * 2, p1[1] + (p2[1] - p0[1]) / 6 * t * 2];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t * 2, p2[1] - (p3[1] - p1[1]) / 6 * t * 2];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1]}`;
  }
  return d;
}
const linePath = smoothPath(chartPts);
const lineEl = $('[data-chart-line]');
lineEl.setAttribute('d', linePath);
$('[data-chart-area]').setAttribute('d', `${linePath} L960 320 L40 320 Z`);
// Put each note's dot exactly on the curve at its x position.
(function snapNotes() {
  const total = lineEl.getTotalLength();
  $$('[data-chart-notes] > g').forEach((g) => {
    const x = parseFloat(g.getAttribute('transform').match(/translate\(([\d.]+)/)[1]);
    let lo = 0, hi = total;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (lineEl.getPointAtLength(mid).x < x) lo = mid; else hi = mid;
    }
    const p = lineEl.getPointAtLength(lo);
    g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
  });
})();

/* ------------------------------------------------------------------
   3. Ledger data
------------------------------------------------------------------ */
const ledger = $('[data-ledger]');
const months = [
  { m: 'Nov 2026', statement: 48216.40, deposits: 3180.00, outstanding: 1964.22, startDiff: 1216.00 },
  { m: 'Dec 2026', statement: 61904.75, deposits: 2450.00, outstanding: 3118.60, startDiff: 842.50 },
  { m: 'Jan 2027', statement: 38772.10, deposits: 5610.45, outstanding: 892.30, startDiff: 2093.18 },
].map(r => ({ ...r, adjusted: +(r.statement + r.deposits - r.outstanding).toFixed(2) }));
const money = (v) => '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const cell = (k) => $(`[data-k="${k}"]`, ledger);
function paintLedger(r, p = 1, diff = 0) {
  cell('statement').textContent = money(r.statement * p);
  cell('deposits').textContent = '+ ' + money(r.deposits * p);
  cell('outstanding').textContent = '− ' + money(r.outstanding * p);
  cell('adjusted').textContent = money(r.adjusted * p);
  cell('books').textContent = money(r.adjusted * p);
  $('.dbl', cell('diff')).textContent = money(diff);
}
function showBalanced(r) {
  $('[data-ledger-month]').textContent = r.m;
  paintLedger(r, 1, 0);
  ledger.classList.add('is-balanced');
  $('[data-ledger-status-text]').textContent = 'Balanced';
  $('[data-ledger-progress]').style.transform = 'scaleX(1)';
}

/* ------------------------------------------------------------------
   4. Effects layer
------------------------------------------------------------------ */
if (reduce) {
  root.classList.add('no-fx');
  showBalanced(months[0]);
} else {
  try {
    const [anime, motion, lenisMod] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/animejs@5.0.1/+esm'),
      import('https://cdn.jsdelivr.net/npm/motion@15.0.3/+esm'),
      import('https://cdn.jsdelivr.net/npm/lenis@1.3.30/+esm'),
    ]);
    startEffects(anime, motion, lenisMod.default);
  } catch (err) {
    console.warn('[fx] effect libraries unavailable, showing the static page', err);
    root.classList.add('no-fx');
    showBalanced(months[0]);
  }
  // Hero WebGL gradient loads last, after the page is interactive.
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 600));
  const startGradient = () => idle(() => {
    import('./hero-gradient.js')
      .then((m) => m.mountGradient($('#hero-gradient')))
      .catch((err) => console.warn('[fx] ShaderGradient unavailable, keeping the CSS gradient', err));
  });
  if (document.readyState === 'complete') startGradient();
  else addEventListener('load', startGradient, { once: true });
}

function startEffects(anime, motion, Lenis) {
  const { animate: aAnimate, createTimeline, stagger, splitText, scrambleText, createDrawable, utils } = anime;
  const { animate, scroll, inView } = motion;
  const ease = [0.22, 1, 0.36, 1];

  /* Lenis smooth scrolling + anchor links */
  const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -72 } });
  $('[data-to-top]').addEventListener('click', (e) => { e.preventDefault(); lenis.scrollTo(0); });
  window.__lenis = lenis;

  /* Hero headline: word-by-word rise (anime.js splitText) */
  const title = $('[data-split]');
  const split = splitText(title, { words: { wrap: 'clip', class: 'word' }, accessible: true });
  $$('.word', title).forEach((w) => w.parentElement.classList.add('word-clip'));
  root.classList.add('fx');
  if (!capture) {
    utils.set(split.words, { y: '110%' });
    aAnimate(split.words, { y: ['110%', '0%'], duration: 1150, delay: stagger(55, { start: 120 }), ease: 'out(4)' });
  }

  /* Mono labels scramble in when they enter view */
  if (!capture) $$('[data-scramble]').forEach((el) => {
    inView(el, () => {
      aAnimate(el, { innerHTML: scrambleText({ chars: 'A-Z0-9/·', cursor: '_', settleRate: 24 }), duration: 900 });
    }, { margin: '0px 0px -8% 0px' });
  });

  /* Section reveals (Motion inView) with a small stagger per batch */
  let batch = 0;
  let batchFrame = 0;
  if (capture) $$('.reveal').forEach((el) => el.classList.add('is-in'));
  else inView('.reveal', (el) => {
    if (!batchFrame) batchFrame = requestAnimationFrame(() => { batch = 0; batchFrame = 0; });
    const delay = Math.min(batch++, 5) * 0.08;
    animate(el, { opacity: [0, 1], y: [26, 0] }, { duration: 0.95, ease, delay })
      .finished.then(() => el.classList.add('is-in'));
  }, { margin: '0px 0px -12% 0px' });

  /* Ledger: anime.js timeline counts every row, then balances to $0.00 */
  const ledgerHead = { el: $('[data-ledger-month]'), status: $('[data-ledger-status-text]'), bar: $('[data-ledger-progress]') };
  let heroVisible = true;
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(ledger);
  function runLedger(i) {
    const r = months[i % months.length];
    ledger.classList.remove('is-balanced');
    ledgerHead.status.textContent = 'Reconciling…';
    aAnimate(ledgerHead.el, { innerHTML: scrambleText({ text: r.m, chars: 'A-Z0-9', settleRate: 30 }), duration: 600 });
    const s = { p: 0, d: r.startDiff };
    const tl = createTimeline({ onComplete: () => {
      ledger.classList.add('is-balanced');
      ledgerHead.status.textContent = 'Balanced';
      setTimeout(function next() {
        if (heroVisible && !document.hidden) runLedger(i + 1);
        else setTimeout(next, 800);
      }, 3600);
    } });
    tl.add(s, { p: [0, 1], duration: 1500, ease: 'out(3)', onUpdate: () => paintLedger(r, s.p, s.d) }, 0)
      .add(s, { d: [r.startDiff, 0], duration: 1300, ease: 'inOut(3)', onUpdate: () => paintLedger(r, s.p, s.d) }, 1100)
      .add(ledgerHead.bar, { scaleX: [0, 1], duration: 2400, ease: 'inOut(2)' }, 0);
  }
  if (capture) showBalanced(months[0]);
  else {
    paintLedger(months[0], 0, months[0].startDiff);
    setTimeout(() => runLedger(0), 700);
  }

  /* Ledger tilt on pointer move (Motion springs) */
  const ledgerAnim = ledger.getAnimations?.()[0];
  const freeLedger = () => { ledger.style.animation = 'none'; ledger.style.opacity = '1'; };
  if (ledgerAnim) ledgerAnim.finished.then(freeLedger); else freeLedger();
  if (matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      animate(ledger, { rotateY: x * 10, rotateX: -y * 8, transformPerspective: 1000 }, { type: 'spring', stiffness: 90, damping: 18 });
    });
    hero.addEventListener('pointerleave', () => animate(ledger, { rotateY: 0, rotateX: 0 }, { type: 'spring', stiffness: 90, damping: 18 }));

    /* Magnetic primary buttons */
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        animate(btn, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3 }, { type: 'spring', stiffness: 220, damping: 16 });
      });
      btn.addEventListener('pointerleave', () => animate(btn, { x: 0, y: 0 }, { type: 'spring', stiffness: 220, damping: 16 }));
    });
  }

  /* Seasonal chart: anime.js draws the line, then the notes pop in */
  const chart = $('[data-chart]');
  const [lineDrawable] = createDrawable($('[data-chart-line]'));
  const [steadyDrawable] = createDrawable($('[data-chart-steady]'));
  if (!capture) utils.set(lineDrawable, { draw: '0 0' });
  if (!capture) utils.set(steadyDrawable, { draw: '0 0' });
  if (!capture) utils.set('[data-chart-area]', { opacity: 0 });
  if (!capture) utils.set('[data-chart-notes] .note', { opacity: 0 });
  if (!capture) inView(chart, () => {
    createTimeline({ defaults: { ease: 'inOut(3)' } })
      .add(lineDrawable, { draw: ['0 0', '0 1'], duration: 2200 }, 250)
      .add('[data-chart-area]', { opacity: [0, 1], duration: 1200, ease: 'out(2)' }, 1200)
      .add(steadyDrawable, { draw: ['0 0', '0 1'], duration: 1600 }, 900)
      .add('[data-chart-notes] .note', { opacity: [0, 1], scale: [0.6, 1], duration: 600, delay: stagger(160), ease: 'out(3)' }, 1500);
  }, { amount: 0.4 });

  /* How it works: the rail fills as you scroll (Motion scroll) */
  const stepsWrap = $('[data-steps]');
  const stepEls = $$('.step', stepsWrap);
  if (capture) {
    $('[data-steps-fill]').style.transform = 'scaleY(.72)';
    stepEls.slice(0, 2).forEach((li) => li.classList.add('is-active'));
  } else {
    const fill = $('[data-steps-fill]');
    scroll((p) => {
      fill.style.transform = `scaleY(${p})`;
      const railH = stepsWrap.offsetHeight;
      stepEls.forEach((li) => li.classList.toggle('is-active', p * railH >= li.offsetTop - 4));
    }, { target: stepsWrap, offset: ['start 70%', 'end 55%'] });
  }

  /* Photo band: parallax + word-by-word light-up tied to scroll */
  const band = $('.photo-band');
  scroll(animate($('[data-parallax]'), { y: ['-9%', '9%'] }, { ease: 'linear' }), { target: band, offset: ['start end', 'end start'] });
  const quote = $('[data-split-scroll]');
  const qSplit = splitText(quote, { words: { class: 'w' }, accessible: true });
  const qWords = qSplit.words;
  if (!capture) scroll((progress) => {
    const n = qWords.length;
    qWords.forEach((w, i) => {
      const local = Math.min(Math.max(progress * (n + 2) - i, 0), 1);
      w.style.opacity = String(0.18 + 0.82 * local);
    });
  }, { target: band, offset: ['start 85%', 'center 45%'] });

  /* Footer wordmark rises letter by letter */
  const word = $('.footer-word');
  const fSplit = splitText(word, { chars: { wrap: 'clip' } });
  if (!capture) utils.set(fSplit.chars, { y: '105%' });
  if (!capture) inView(word, () => {
    aAnimate(fSplit.chars, { y: ['105%', '0%'], duration: 1000, delay: stagger(22), ease: 'out(4)' });
  }, { amount: 0.5 });
}
