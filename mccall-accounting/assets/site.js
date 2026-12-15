// McCall Accounting & Tax: concept site effects (shared by every page)
// Lenis (smooth scroll) · anime.js (split text, scramble, SVG draw, ledger and checklist loops)
// Motion (in-view reveals, scroll-linked progress, springs) · ShaderGradient (hero, see hero-gradient.js)
// Each block only runs when its element is on the current page.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
// ?capture: lay the page out for a single tall screenshot (used to make preview images).
const capParam = params.get('capture');
const capture = capParam !== null;
if (capture) root.classList.add('capture');
if (capParam === 'bottom' || capParam === 'mbottom') root.classList.add('capture-bottom');
if (capParam === 'mtop' || capParam === 'mbottom' || capParam === 'mobile') root.classList.add('mobile-cap');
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
  header.classList.toggle('menu-open', open);
  if (open) header.classList.add('is-scrolled');
  else onScroll();
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', mobileMenu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.hidden) setMenu(false); });

// Header: transparent over the hero, paper once past it, tucks away while scrolling down.
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const pastHero = y > (hero ? hero.offsetHeight : 0) - 90;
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

// Contact form (mockup: nothing is sent). ?need=tax etc. preselects the matching chip.
const form = $('[data-form]');
if (form) {
  const status = $('[data-form-status]');
  const need = params.get('need');
  if (need) {
    const chip = $$('input[name="need"]', form).find((r) => r.value === need);
    if (chip) chip.checked = true;
  }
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
}

// Concept tag (hidden for the rest of the visit once closed)
const concept = $('[data-concept]');
if (concept) {
  if (sessionStorage.getItem('concept-hidden')) concept.hidden = true;
  $('[data-concept-close]', concept).addEventListener('click', () => {
    concept.hidden = true;
    sessionStorage.setItem('concept-hidden', '1');
  });
}

/* ------------------------------------------------------------------
   2. Seasonal chart geometry (home page)
------------------------------------------------------------------ */
const lineEl = $('[data-chart-line]');
if (lineEl) {
  const chartPts = [117, 96, 164, 247, 237, 138, 70, 81, 159, 232, 242, 148].map((y, i) => [40 + i * (920 / 11), y]);
  const smoothPath = (pts, t = 0.5) => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t * 2, p1[1] + (p2[1] - p0[1]) / 6 * t * 2];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t * 2, p2[1] - (p3[1] - p1[1]) / 6 * t * 2];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1]}`;
    }
    return d;
  };
  const linePath = smoothPath(chartPts);
  lineEl.setAttribute('d', linePath);
  $('[data-chart-area]').setAttribute('d', `${linePath} L960 320 L40 320 Z`);
  // Put each note's dot exactly on the curve at its x position.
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
}

/* ------------------------------------------------------------------
   3. Hero cards: bank reconciliation (home) and monthly close (bookkeeping)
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

const checklist = $('[data-checklist]');
const checkItems = checklist ? $$('.check-items li', checklist) : [];
function showClosed() {
  checkItems.forEach((li) => li.classList.add('is-done'));
  checklist.classList.add('is-balanced');
  $('[data-check-status-text]', checklist).textContent = 'Closed';
  $('[data-check-progress]', checklist).style.transform = 'scaleX(1)';
}

function showStatic() {
  if (ledger) showBalanced(months[0]);
  if (checklist) showClosed();
}

/* ------------------------------------------------------------------
   4. Effects layer
------------------------------------------------------------------ */
if (reduce) {
  root.classList.add('no-fx');
  showStatic();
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
    showStatic();
  }
  // Hero WebGL gradient loads last, after the page is interactive.
  const gradientEl = $('#hero-gradient');
  if (gradientEl) {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 600));
    const startGradient = () => idle(() => {
      import('./hero-gradient.js')
        .then((m) => m.mountGradient(gradientEl))
        .catch((err) => console.warn('[fx] ShaderGradient unavailable, keeping the CSS gradient', err));
    });
    if (document.readyState === 'complete') startGradient();
    else addEventListener('load', startGradient, { once: true });
  }
}

function startEffects(anime, motion, Lenis) {
  const { animate: aAnimate, createTimeline, stagger, splitText, scrambleText, createDrawable, utils } = anime;
  const { animate, scroll, inView } = motion;
  const ease = [0.22, 1, 0.36, 1];
  const spring = { type: 'spring', stiffness: 90, damping: 18 };

  /* Lenis smooth scrolling + same-page anchor links */
  const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -72 } });
  const toTop = $('[data-to-top]');
  if (toTop) toTop.addEventListener('click', (e) => { e.preventDefault(); lenis.scrollTo(0); });
  window.__lenis = lenis;
  // Arriving with a #hash from another page (e.g. bookkeeping/#cleanup): keep the target in place
  // while web fonts and images settle the layout, until the visitor scrolls on their own.
  if (location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      let settled = false;
      const go = () => { if (!settled) lenis.scrollTo(target, { immediate: true, force: true }); };
      const ro = new ResizeObserver(go);
      ro.observe(document.body);
      const stop = () => { settled = true; ro.disconnect(); };
      ['wheel', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, stop, { once: true, passive: true }));
      setTimeout(stop, 2500);
      go();
    }
  }

  /* Hero headline: word-by-word rise (anime.js splitText) */
  const title = $('[data-split]');
  if (title) {
    const split = splitText(title, { words: { wrap: 'clip', class: 'word' }, accessible: true });
    $$('.word', title).forEach((w) => w.parentElement.classList.add('word-clip'));
    if (!capture) {
      utils.set(split.words, { y: '110%' });
      aAnimate(split.words, { y: ['110%', '0%'], duration: 1150, delay: stagger(55, { start: 120 }), ease: 'out(4)' });
    }
  }
  root.classList.add('fx');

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

  /* Home ledger: anime.js timeline counts every row, then balances to $0.00 */
  if (ledger) {
    const head = { el: $('[data-ledger-month]'), status: $('[data-ledger-status-text]'), bar: $('[data-ledger-progress]') };
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(ledger);
    const runLedger = (i) => {
      const r = months[i % months.length];
      ledger.classList.remove('is-balanced');
      head.status.textContent = 'Reconciling…';
      aAnimate(head.el, { innerHTML: scrambleText({ text: r.m, chars: 'A-Z0-9', settleRate: 30 }), duration: 600 });
      const s = { p: 0, d: r.startDiff };
      createTimeline({ onComplete: () => {
        ledger.classList.add('is-balanced');
        head.status.textContent = 'Balanced';
        setTimeout(function next() {
          if (visible && !document.hidden) runLedger(i + 1);
          else setTimeout(next, 800);
        }, 3600);
      } })
        .add(s, { p: [0, 1], duration: 1500, ease: 'out(3)', onUpdate: () => paintLedger(r, s.p, s.d) }, 0)
        .add(s, { d: [r.startDiff, 0], duration: 1300, ease: 'inOut(3)', onUpdate: () => paintLedger(r, s.p, s.d) }, 1100)
        .add(head.bar, { scaleX: [0, 1], duration: 2400, ease: 'inOut(2)' }, 0);
    };
    if (capture) showBalanced(months[0]);
    else {
      paintLedger(months[0], 0, months[0].startDiff);
      setTimeout(() => runLedger(0), 700);
    }
  }

  /* Bookkeeping checklist: items tick off one by one, then the month closes */
  if (checklist) {
    const monthEl = $('[data-check-month]', checklist);
    const statusText = $('[data-check-status-text]', checklist);
    const bar = $('[data-check-progress]', checklist);
    const names = ['Jan 2027', 'Feb 2027', 'Mar 2027'];
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(checklist);
    const step = 520;
    const runChecklist = (i) => {
      checklist.classList.remove('is-balanced');
      checkItems.forEach((li) => li.classList.remove('is-done'));
      statusText.textContent = 'In progress';
      aAnimate(monthEl, { innerHTML: scrambleText({ text: names[i % names.length], chars: 'A-Z0-9', settleRate: 30 }), duration: 600 });
      aAnimate(bar, { scaleX: [0, 1], duration: checkItems.length * step + 200, ease: 'inOut(2)' });
      checkItems.forEach((li, k) => setTimeout(() => li.classList.add('is-done'), 420 + k * step));
      setTimeout(() => {
        checklist.classList.add('is-balanced');
        statusText.textContent = 'Closed';
        setTimeout(function next() {
          if (visible && !document.hidden) runChecklist(i + 1);
          else setTimeout(next, 800);
        }, 3600);
      }, 420 + checkItems.length * step);
    };
    if (capture) showClosed();
    else setTimeout(() => runChecklist(0), 700);
  }

  /* Hero card tilt on pointer move (Motion springs) and magnetic primary buttons */
  const tiltCard = hero && $('[data-tilt]', hero);
  if (tiltCard) {
    // Let the CSS entrance finish before Motion takes over the transform.
    const entrance = tiltCard.getAnimations?.().find((a) => a.animationName === 'fadeUp');
    const free = () => { tiltCard.style.animation = 'none'; tiltCard.style.opacity = '1'; };
    if (entrance) entrance.finished.then(free).catch(free); else free();
  }
  if (matchMedia('(pointer: fine)').matches) {
    if (tiltCard) {
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        animate(tiltCard, { rotateY: x * 10, rotateX: -y * 8, transformPerspective: 1000 }, spring);
      });
      hero.addEventListener('pointerleave', () => animate(tiltCard, { rotateY: 0, rotateX: 0 }, spring));
    }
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
  if (chart) {
    const [lineDrawable] = createDrawable($('[data-chart-line]'));
    const [steadyDrawable] = createDrawable($('[data-chart-steady]'));
    if (!capture) {
      utils.set(lineDrawable, { draw: '0 0' });
      utils.set(steadyDrawable, { draw: '0 0' });
      utils.set('[data-chart-area]', { opacity: 0 });
      utils.set('[data-chart-notes] .note', { opacity: 0 });
      inView(chart, () => {
        createTimeline({ defaults: { ease: 'inOut(3)' } })
          .add(lineDrawable, { draw: ['0 0', '0 1'], duration: 2200 }, 250)
          .add('[data-chart-area]', { opacity: [0, 1], duration: 1200, ease: 'out(2)' }, 1200)
          .add(steadyDrawable, { draw: ['0 0', '0 1'], duration: 1600 }, 900)
          .add('[data-chart-notes] .note', { opacity: [0, 1], scale: [0.6, 1], duration: 600, delay: stagger(160), ease: 'out(3)' }, 1500);
      }, { amount: 0.4 });
    }
  }

  /* How it works: the rail fills as you scroll (Motion scroll) */
  const stepsWrap = $('[data-steps]');
  if (stepsWrap) {
    const stepEls = $$('.step', stepsWrap);
    const fill = $('[data-steps-fill]', stepsWrap);
    if (capture) {
      fill.style.transform = 'scaleY(.72)';
      stepEls.slice(0, 2).forEach((li) => li.classList.add('is-active'));
    } else {
      scroll((p) => {
        fill.style.transform = `scaleY(${p})`;
        const railH = stepsWrap.offsetHeight;
        stepEls.forEach((li) => li.classList.toggle('is-active', p * railH >= li.offsetTop - 4));
      }, { target: stepsWrap, offset: ['start 70%', 'end 55%'] });
    }
  }

  /* Photo band: parallax + word-by-word light-up tied to scroll */
  const band = $('.photo-band');
  if (band) {
    scroll(animate($('[data-parallax]', band), { y: ['-9%', '9%'] }, { ease: 'linear' }), { target: band, offset: ['start end', 'end start'] });
    const quote = $('[data-split-scroll]', band);
    const qWords = splitText(quote, { words: { class: 'w' }, accessible: true }).words;
    if (!capture) scroll((progress) => {
      const n = qWords.length;
      qWords.forEach((w, i) => {
        const local = Math.min(Math.max(progress * (n + 2) - i, 0), 1);
        w.style.opacity = String(0.18 + 0.82 * local);
      });
    }, { target: band, offset: ['start 85%', 'center 45%'] });
  }

  /* Footer wordmark rises letter by letter */
  const word = $('.footer-word');
  if (word) {
    const fSplit = splitText(word, { chars: { wrap: 'clip' } });
    if (!capture) {
      utils.set(fSplit.chars, { y: '105%' });
      inView(word, () => {
        aAnimate(fSplit.chars, { y: ['105%', '0%'], duration: 1000, delay: stagger(22), ease: 'out(4)' });
      }, { amount: 0.5 });
    }
  }
}
