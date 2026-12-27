/* Halden Web Design: prototype for John Spilotros and Ethan Gardner. */
const TRADES = {
  food: ['#c93722', 'Come hungry.', 'See the menu'],
  shop: ['#2f6b57', 'Come on in.', 'What’s in stock'],
  trade: ['#1f5f8b', 'Call us first.', 'Get a quote'],
  stay: ['#8a5a14', 'Stay a while.', 'Check dates'],
};
const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);

/* The visitor's own shop */
function fit(sign) {
  sign.style.fontSize = '';
  let size = parseFloat(getComputedStyle(sign).fontSize);
  while (size > 17 && sign.scrollWidth > sign.clientWidth) sign.style.fontSize = `${--size}px`;
}
function paint(value) {
  const v = value.trim();
  $$('[data-biz]').forEach((e) => (e.textContent = v || 'Your business'));
  $('[data-biz-lc]').textContent = v || 'your business';
  $$('.yours .sign').forEach((s) => { fit(s); s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); });
}
const a = $('#biz'), b = $('#biz2');
a.oninput = () => { b.value = a.value; paint(a.value); };
b.oninput = () => { a.value = b.value; paint(b.value); };
$$('[name=trade]').forEach((r) => (r.onchange = () => {
  const [color, line, cta] = TRADES[r.value];
  $$('.yours').forEach((s) => s.style.setProperty('--awn', color));
  $$('[data-line]').forEach((e) => (e.textContent = line));
  $$('[data-cta]').forEach((e) => (e.textContent = cta));
}));
const fitAll = () => $$('.sign').forEach(fit);
document.fonts.ready.then(fitAll);

/* Start the street with the visitor's shop in the middle */
const street = $('.street'), yours = $('#yours');
const center = () => { street.scrollLeft = yours.offsetLeft - (street.clientWidth - yours.offsetWidth) / 2; };
center(); addEventListener('load', center); addEventListener('resize', () => { center(); fitAll(); });

$('#form').onsubmit = (e) => {
  e.preventDefault();
  const s = $('.sent');
  s.hidden = false;
  s.textContent = 'This is a prototype, so nothing was sent. Call or email John or Ethan above and it reaches them.';
};
