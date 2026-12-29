/* Front page: draws the shirts, fills the prices from the catalog, and runs the small interactions. */
(function () {
  'use strict';
  var Shirt = window.MikesShirt, Cat = window.MikesCatalog;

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
  var heroColors = ['#1F2A44', '#FFFFFF', '#1B1B1B', '#C8202F', '#1F4D36', '#F26B21', '#9CC9E8', '#F2A7BE'];
  function paintHero(hex) {
    heroBox.innerHTML = Shirt.svg({ color: hex, art: heroArt(hex), label: 'A ' + Cat.colorName(hex).toLowerCase() + ' t-shirt with a sample print that says Your idea goes here' });
    heroName.textContent = Cat.colorName(hex);
    heroSw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.hex === hex)); });
  }
  if (heroBox && heroSw) {
    heroColors.forEach(function (hex) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.style.background = hex;
      b.dataset.hex = hex;
      b.title = Cat.colorName(hex);
      b.setAttribute('aria-label', Cat.colorName(hex));
      b.addEventListener('click', function () { paintHero(hex); });
      heroSw.appendChild(b);
    });
    paintHero(heroColors[0]);
  }

  /* App preview. */
  var appBox = document.querySelector('[data-app-shirt]');
  if (appBox) appBox.innerHTML = Shirt.svg({ color: '#1F4D36', art: teamArt('#1F4D36') });
  var appPrice = document.querySelector('[data-app-price]');
  if (appPrice) appPrice.textContent = Cat.money(Cat.calc({ style: 'classic', sizes: { M: 12 } }).total);

  /* Style cards. */
  var cardColors = { classic: '#F2C230', heavy: '#1B1B1B', long: '#2447B8' };
  document.querySelectorAll('[data-style]').forEach(function (card) {
    var st = Cat.style(card.dataset.style);
    var art = card.querySelector('[data-style-art]');
    if (art) art.innerHTML = Shirt.svg({ shape: st.shape, color: cardColors[st.id], label: st.name });
    var from = card.querySelector('[data-from]');
    if (from) from.textContent = Cat.money(Cat.unitAt(st.id, 1));
  });

  var all = document.querySelector('[data-all-colors]');
  if (all) Cat.COLORS.forEach(function (c) {
    var s = document.createElement('span');
    s.className = 'swatch';
    s.style.background = c.hex;
    s.title = c.name;
    s.setAttribute('role', 'img');
    s.setAttribute('aria-label', c.name);
    all.appendChild(s);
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
})();
