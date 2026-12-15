// Faith Roy: concept site effects
// Lenis (smooth scroll) · anime.js (split headline, scramble labels, 72-hour ring) · Motion (reveals, hero parallax)
// The page works without any of these: plain behaviors run first, effects load after.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
// ?capture lays the page out for full-page screenshots (no hidden reveals, no hiding header).
const capture = params.has('capture');
if (capture) root.classList.add('capture');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ------------------------------------------------------------------
   1. Plain behaviors
------------------------------------------------------------------ */
const header = $('[data-header]');
const menuBtn = $('[data-menu-btn]');
const mobileMenu = $('[data-mobile-menu]');
const hero = $('.hero');

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  mobileMenu.hidden = !open;
  header.classList.toggle('menu-open', open);
  onScroll();
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.hidden) setMenu(false); });

let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const pastHero = y > (hero ? hero.offsetHeight : 0) - 90;
  const menuOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  header.classList.toggle('is-scrolled', pastHero || menuOpen);
  header.classList.toggle('is-solid-dark', y > 40 && !pastHero && !menuOpen);
  if (!capture) {
    if (!menuOpen && y > lastY + 2 && y > 520) header.classList.add('is-hidden');
    if (y < lastY - 2 || y < 520) header.classList.remove('is-hidden');
  }
  lastY = y;
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Buttons with data-need preselect the matching chip in the contact form.
const contactForm = $('[data-form="contact"]');
function presetNeed(need) {
  if (!contactForm || !need) return;
  const input = $(`input[name="need"][value="${need}"]`, contactForm);
  if (input) input.checked = true;
}
$$('[data-need]').forEach((a) => a.addEventListener('click', () => presetNeed(a.dataset.need)));
presetNeed(params.get('need'));

// Forms are a mockup: validate, then explain what the live site would do.
$$('[data-form]').forEach((form) => {
  const status = $('[data-form-status]', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = $$('input[required]', form);
    let bad = null;
    required.forEach((i) => {
      const ok = i.type === 'email' ? /.+@.+\..+/.test(i.value.trim()) : i.value.trim() !== '';
      i.classList.toggle('is-bad', !ok);
      if (!ok && !bad) bad = i;
    });
    if (bad) {
      status.className = 'form-status mono bad';
      status.textContent = 'Please fill in the highlighted fields.';
      bad.focus();
      return;
    }
    status.className = 'form-status mono ok';
    status.textContent = form.dataset.form === 'home-value'
      ? 'Preview only: on the live site this goes straight to Faith, and your market analysis arrives within 72 hours.'
      : 'Preview only: on the live site this lands in Faith\'s inbox right away.';
  });
  $$('input', form).forEach((i) => i.addEventListener('input', () => i.classList.remove('is-bad')));
});

// "None" outbuildings clears the others, and the others clear "None".
const outs = $$('input[name="out"]');
outs.forEach((o) => o.addEventListener('change', () => {
  if (!o.checked) return;
  outs.forEach((x) => { if (x !== o && (o.value === 'none' || x.value === 'none')) x.checked = false; });
}));

const concept = $('[data-concept]');
const conceptClose = $('[data-concept-close]');
if (concept && conceptClose) conceptClose.addEventListener('click', () => { concept.hidden = true; });

/* ------------------------------------------------------------------
   2. Effects layer
------------------------------------------------------------------ */
if (reduce || capture) {
  root.classList.add('no-fx');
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
    root.classList.remove('fx');
    root.classList.add('no-fx');
  }
}

function startEffects(anime, motion, Lenis) {
  const { animate: aAnimate, stagger, splitText, scrambleText, utils } = anime;
  const { animate, scroll, inView } = motion;
  const ease = [0.22, 1, 0.36, 1];

  /* Smooth scrolling + anchor links */
  const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -70 } });
  const toTop = $('[data-to-top]');
  if (toTop) toTop.addEventListener('click', (e) => { e.preventDefault(); lenis.scrollTo(0); });
  window.__lenis = lenis;

  /* Hero headline rises word by word */
  const title = $('[data-split]');
  if (title) {
    const split = splitText(title, { words: { wrap: 'clip', class: 'word' }, accessible: true });
    $$('.word', title).forEach((w) => w.parentElement.classList.add('word-clip'));
    utils.set(split.words, { y: '110%' });
    aAnimate(split.words, { y: ['110%', '0%'], duration: 1200, delay: stagger(70, { start: 150 }), ease: 'out(4)' });
  }
  const heroBits = $$('.hero .eyebrow, .hero-lede, .hero-ctas, .hero-foot');
  animate(heroBits, { opacity: [0, 1], y: [18, 0] }, { duration: 1, ease, delay: motion.stagger(0.1, { startDelay: 0.45 }) });
  // Safety net: if animation frames are paused (background tab), never leave the hero hidden.
  setTimeout(() => {
    $$('.word', title || document).forEach((w) => { w.style.transform = 'none'; });
    heroBits.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
  }, 2600);
  root.classList.add('fx');

  /* Hero photo drifts slower than the page */
  const heroImg = $('[data-hero-img]');
  if (heroImg && hero) {
    scroll(animate(heroImg, { transform: ['translateY(0px) scale(1.04)', 'translateY(140px) scale(1.12)'] }, { ease: 'linear' }),
      { target: hero, offset: ['start start', 'end start'] });
  }

  /* Prairie aerial drifts behind the town list */
  const prairieImg = $('[data-prairie-img]');
  if (prairieImg) {
    scroll(animate(prairieImg, { transform: ['scale(1.18) translateY(-4%)', 'scale(1.18) translateY(4%)'] }, { ease: 'linear' }),
      { target: prairieImg.closest('section'), offset: ['start end', 'end start'] });
  }

  /* Kicker labels scramble in */
  $$('[data-scramble]').forEach((el) => {
    inView(el, () => {
      aAnimate(el, { innerHTML: scrambleText({ chars: 'A-Z0-9/', cursor: '_', settleRate: 24 }), duration: 900 });
    }, { margin: '0px 0px -8% 0px' });
  });

  /* Section reveals, lightly staggered per batch */
  let batch = 0;
  let batchFrame = 0;
  inView('.reveal', (el) => {
    if (!batchFrame) batchFrame = requestAnimationFrame(() => { batch = 0; batchFrame = 0; });
    const delay = Math.min(batch++, 5) * 0.08;
    animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 0.95, ease, delay })
      .finished.then(() => el.classList.add('is-in'));
  }, { margin: '0px 0px -10% 0px' });

  /* 72-hour ring: fills and counts up when it comes into view */
  const ring = $('[data-ring]');
  const count = $('[data-count]');
  if (ring && count) {
    const len = 2 * Math.PI * 52;
    ring.style.strokeDasharray = String(len);
    ring.style.strokeDashoffset = String(len);
    count.textContent = '0';
    inView(ring, () => {
      const s = { v: 0 };
      aAnimate(s, { v: 72, duration: 1800, ease: 'out(3)', onUpdate: () => {
        count.textContent = String(Math.round(s.v));
        ring.style.strokeDashoffset = String(len * (1 - s.v / 72));
      } });
    }, { margin: '0px 0px -15% 0px' });
  }

  /* Chips give a little spring when picked */
  $$('.chip input').forEach((i) => i.addEventListener('change', () => {
    const pill = i.nextElementSibling;
    if (i.checked && pill) animate(pill, { scale: [0.92, 1] }, { type: 'spring', stiffness: 500, damping: 16 });
  }));
}
