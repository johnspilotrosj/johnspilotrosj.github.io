/* Front page: draws the shirts, fills the prices from the catalog, and runs the small interactions. */
(function () {
  'use strict';
  var Shirt = window.TeeShirt, Cat = window.TeeCatalog;

  /* The little "Free concept" pill, on every page of this mockup. */
  var tag = document.querySelector('[data-concept]');
  if (tag) {
    var close = tag.querySelector('[data-concept-close]');
    if (close) close.addEventListener('click', function () { tag.remove(); });
  }

  /* Fade sections in as they scroll into view. */
  var reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  if (!Shirt || !Cat) return;

  function inks(color) {
    var dark = Shirt.isDark(color);
    return { main: dark ? '#FFFFFF' : '#151412', pop: dark ? '#FFC928' : '#FF4A1C' };
  }

  function star(cx, cy, r, fill) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 ? r * 0.42 : r, a = Math.PI * i / 5 - Math.PI / 2;
      d += (i ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1);
    }
    return '<path d="' + d + 'Z" fill="' + fill + '"/>';
  }

  /* Sample print for the hero shirt. */
  function heroArt(color) {
    var k = inks(color), f = 'font-family="Bricolage Grotesque, Arial Black, sans-serif" font-weight="800" text-anchor="middle"';
    return star(300, 178, 24, k.pop) +
      '<text x="300" y="258" font-size="62" letter-spacing="-1.5" fill="' + k.main + '" ' + f + '>YOUR</text>' +
      '<text x="300" y="314" font-size="62" letter-spacing="-1.5" fill="' + k.pop + '" ' + f + '>IDEA</text>' +
      '<rect x="232" y="330" width="136" height="5" rx="2.5" fill="' + k.main + '"/>' +
      '<text x="300" y="360" font-size="17" letter-spacing="5" fill="' + k.main + '" font-family="DM Mono, monospace" font-weight="500" text-anchor="middle">GOES HERE</text>';
  }

  /* Sample print for the app preview. */
  function teamArt(color) {
    var k = inks(color), f = 'font-family="Bricolage Grotesque, Arial Black, sans-serif" font-weight="800" text-anchor="middle"';
    return '<text x="300" y="206" font-size="15" letter-spacing="5" fill="' + k.pop + '" font-family="DM Mono, monospace" font-weight="500" text-anchor="middle">EST. 2027</text>' +
      '<text x="300" y="262" font-size="50" letter-spacing="-1" fill="' + k.main + '" ' + f + '>LAKE</text>' +
      '<text x="300" y="308" font-size="50" letter-spacing="-1" fill="' + k.main + '" ' + f + '>CREW</text>' +
      '<rect x="240" y="322" width="120" height="5" rx="2.5" fill="' + k.pop + '"/>' +
      '<rect x="205" y="142" width="190" height="253" fill="none" stroke="' + k.main + '" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="6 6" rx="4"/>';
  }

  /* Hero: a shirt you can recolor. */
  var heroBox = document.querySelector('[data-hero-shirt]');
  var heroSw = document.querySelector('[data-hero-swatches]');
  var heroName = document.querySelector('[data-hero-color]');
  var heroColors = ['#212642', '#FFFFFF', '#1B1B1B', '#D0071E', '#223E25', '#FF6F32', '#C7D7EF', '#FDBFC7'];
  function paintHero(hex) {
    heroBox.innerHTML = Shirt.svg({ color: hex, art: heroArt(hex), label: 'A ' + Cat.colorName(hex, 'classic').toLowerCase() + ' t-shirt with a sample print that says Your idea goes here' });
    heroName.textContent = Cat.colorName(hex, 'classic');
    heroSw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.hex === hex)); });
  }
  if (heroBox && heroSw) {
    heroColors.forEach(function (hex) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.style.background = hex;
      b.dataset.hex = hex;
      b.title = Cat.colorName(hex, 'classic');
      b.setAttribute('aria-label', Cat.colorName(hex, 'classic'));
      b.addEventListener('click', function () { paintHero(hex); });
      heroSw.appendChild(b);
    });
    paintHero(heroColors[0]);
  }

  /* App preview. */
  var appBox = document.querySelector('[data-app-shirt]');
  if (appBox) appBox.innerHTML = Shirt.svg({ color: '#223E25', art: teamArt('#223E25') });
  var appPrice = document.querySelector('[data-app-price]');
  var appOrder = Cat.calc({ style: 'classic', sizes: { M: 12 } });
  if (appPrice) appPrice.textContent = Cat.money(appOrder.total);
  var appOff = document.querySelector('[data-app-off]');
  if (appOff) appOff.textContent = appOrder.pct + '% off';

  /* Style cards. */
  var cardColors = { classic: '#FFD667', heavy: '#DB642F', long: '#1652AC' };
  document.querySelectorAll('[data-style]').forEach(function (card) {
    var st = Cat.style(card.dataset.style);
    var art = card.querySelector('[data-style-art]');
    if (art) art.innerHTML = Shirt.svg({ shape: st.shape, color: cardColors[st.id], label: st.name });
    var from = card.querySelector('[data-from]');
    if (from) from.textContent = Cat.money(Cat.unitAt(st.id, 1));
    var blank = card.querySelector('[data-blank]');
    if (blank) blank.textContent = st.blank;
    var count = card.querySelector('[data-count]');
    if (count) count.textContent = st.colors.length + ' colors';
    var row = card.querySelector('[data-style-colors]');
    if (row) st.colors.forEach(function (c) {
      var s = document.createElement('span');
      s.className = 'swatch';
      s.style.background = c.hex;
      s.title = c.name;
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', c.name);
      row.appendChild(s);
    });
  });

  /* Price table, straight from the catalog. */
  var rows = document.querySelector('[data-price-rows]');
  if (rows) {
    var mins = [1, 6, 12, 24, 50];
    rows.innerHTML = Cat.STYLES.map(function (st) {
      return '<tr><th scope="row">' + st.name + '</th>' + mins.map(function (m) { return '<td>' + Cat.money(Cat.unitAt(st.id, m)) + '</td>'; }).join('') + '</tr>';
    }).join('');
  }
  var back = document.querySelector('[data-back]');
  if (back) back.textContent = Cat.money(Cat.BACK_PRINT_CENTS);
  var big = document.querySelector('[data-big]');
  if (big) big.textContent = Cat.money(Cat.BIG_SIZE_CENTS['2XL']);
  var big3 = document.querySelector('[data-big3]');
  if (big3) big3.textContent = Cat.money(Cat.BIG_SIZE_CENTS['3XL']);
  var shipFirst = document.querySelector('[data-ship-first]');
  if (shipFirst) shipFirst.textContent = Cat.money(Cat.SHIP_FIRST_CENTS);
  var shipExtra = document.querySelector('[data-ship-extra]');
  if (shipExtra) shipExtra.textContent = Cat.money(Cat.SHIP_EXTRA_CENTS);
})();
