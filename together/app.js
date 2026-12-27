/* Prototype for John Spilotros and Ethan Gardner. The name and the price list are both undecided,
   so the bar at the bottom switches them. The choice stays in the link: ?name=packstring&prices=ethan */
const NAMES = {
  larch: ['Western Larch', 'The tree that turns gold every fall.'],
  packstring: ['Packstring', 'The mule line that hauls supplies in.'],
  front: ['Front Street', 'Every small town has one.'],
  twoup: ['Two Up', 'Printer’s term: two pages side by side.'],
  surnames: ['Gardner & Spilotros', 'Just your names.'],
};
/* Both lists are copied from the two live sites (spilo.xyz and ethgrd.com, December 2026). */
const PLANS = {
  john: {
    terms: 'You pay for the build only after you approve the finished site, right before it goes live.',
    fine: 'The $100 monthly plan on the Website is optional. Without it the site stays up, and you pay for changes one at a time.',
    rows: [
      ['Get Found', 'No website yet, just your Google listing set up or cleaned up, a review card customers can scan, and a professional email address.', '$250', 'then $50 a month'],
      ['Website', 'Up to five pages. The monthly plan covers hosting, unlimited updates, and keeping your Google listing current.', '$950', 'then $100 a month, optional'],
      ['Website Plus', 'Everything in Website, plus a booking or quote form, review card, professional email, and a monthly local search report.', '$950', 'then $200 a month'],
      ['Full Presence', 'Website Plus, a photo and video day, and your social media filmed, posted and answered for you.', 'Ask us', 'priced for each business'],
    ],
  },
  ethan: {
    terms: 'Half to start, half when your site goes live. Every site includes setting up your Google listing.',
    fine: 'Rather not pay up front? The one-page site is also $0 down and $125 a month for 12 months, with the care plan included.',
    rows: [
      ['One page', 'One polished homepage with your services, hours and photos, a tap-to-call button and a map.', '$750', 'one time'],
      ['Standard', 'Up to five pages, with a menu, gallery or listings and a contact form. Good for restaurants, lodging, realtors and builders.', '$1,500', 'one time'],
      ['Custom', 'Online booking, ordering or a store, more than five pages, or a site you can edit yourself.', '$2,500', 'and up'],
      ['Care plan', 'Hosting, security certificate, and up to 30 minutes of small updates a month.', '$50', 'a month, optional'],
    ],
  },
};
const TRADES = {
  food: ['#c93722', 'Come hungry.', 'See the menu'],
  shop: ['#2f6b57', 'Come on in.', 'What’s in stock'],
  trade: ['#1f5f8b', 'Call us first.', 'Get a quote'],
  stay: ['#8a5a14', 'Stay a while.', 'Check dates'],
};
const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
const q = new URLSearchParams(location.search);
const pick = (v, set, d) => (Object.hasOwn(set, v) ? v : d);
let name = pick(q.get('name'), NAMES, 'larch'), plan = pick(q.get('prices'), PLANS, 'john');

function el(tag, text) { const e = document.createElement(tag); e.textContent = text; return e; }

function render() {
  const [label, why] = NAMES[name];
  $$('[data-name]').forEach((e) => (e.textContent = label));
  $('[data-why]').textContent = why;
  document.title = `${label}: websites for small businesses`;
  const p = PLANS[plan];
  $('[data-terms]').textContent = p.terms;
  $('[data-fine]').textContent = p.fine;
  $('[data-board]').replaceChildren(...p.rows.map(([n, what, price, note]) => {
    const li = document.createElement('li'), s = el('strong', price);
    s.append(el('small', note));
    li.append(el('h3', n), el('p', what), s);
    return li;
  }));
}
function save() { history.replaceState(null, '', `?name=${name}&prices=${plan}${location.hash}`); render(); }

$('#name').append(...Object.entries(NAMES).map(([k, [l]]) => new Option(l, k)));
$('#name').value = name; $('#plan').value = plan;
$('#name').onchange = (e) => { name = e.target.value; save(); };
$('#plan').onchange = (e) => { plan = e.target.value; save(); $('#prices').scrollIntoView(); };
$('#hide').onclick = () => $('.proto').remove();
render();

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
