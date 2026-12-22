// Spread the Buzz concept: menu, concept note, scroll reveal, and the order-request builder.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Mobile menu
const menuBtn = $('[data-menu-btn]'), menu = $('#mobile-menu');
if (menuBtn && menu) menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// Concept tag
const tag = $('[data-concept]');
if (tag) $('[data-concept-close]', tag).addEventListener('click', () => tag.remove());

// Scroll reveal
const items = $$('[data-reveal]');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
} else items.forEach(el => el.classList.add('in'));

// Order request: steppers and a running summary
const form = $('[data-order]');
if (form) {
  const count = $('[data-count]'), list = $('[data-lines]'), empty = $('[data-empty]'), msg = $('[data-msg]');
  const inputs = $$('.stepper input', form);
  const clamp = n => Math.max(0, Math.min(24, Number.isFinite(n) ? n : 0));
  function render() {
    let total = 0;
    list.textContent = '';
    inputs.forEach(inp => {
      const n = clamp(parseInt(inp.value, 10));
      inp.value = n;
      if (!n) return;
      total += n;
      const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('b');
      a.textContent = inp.dataset.name; b.textContent = n;
      li.append(a, b); list.append(li);
    });
    count.textContent = total + (total === 1 ? ' jar' : ' jars');
    empty.hidden = total > 0;
    return total;
  }
  form.addEventListener('click', e => {
    const b = e.target.closest('[data-step]');
    if (!b) return;
    const inp = $('input', b.parentElement);
    inp.value = clamp(parseInt(inp.value, 10) + Number(b.dataset.step));
    render();
  });
  inputs.forEach(inp => inp.addEventListener('input', render));
  // Pick a flavor from a link like order/?flavor=Huckleberry
  const want = new URLSearchParams(location.search).get('flavor');
  if (want) { const hit = inputs.find(i => i.dataset.name.toLowerCase() === want.toLowerCase()); if (hit) hit.value = 1; }
  render();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const total = render();
    msg.textContent = total
      ? 'Demo only: nothing was sent. On the live site this request (' + count.textContent + ') lands in the Spread the Buzz inbox and the customer gets a copy.'
      : 'Add at least one jar first.';
    msg.classList.add('show');
    msg.focus();
  });
}
