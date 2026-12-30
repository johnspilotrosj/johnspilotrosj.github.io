/* Print on Demand T-Shirts: the design app.
   A Fabric.js canvas sits over a drawn shirt. Everything stays in the visitor's browser: the design
   is saved to localStorage, uploads are never sent anywhere, and the order form is a demo. */
(function () {
  'use strict';
  var F = window.fabric, Shirt = window.TeeShirt, Cat = window.TeeCatalog;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var tag = $('[data-concept]');
  if (tag) $('[data-concept-close]', tag).addEventListener('click', function () { tag.remove(); });
  if (!F || !Shirt || !Cat) return;

  /* The canvas covers the whole shirt drawing at 3 units per drawing unit (1800 x 1920).
     The print area inside it is 570 x 760 units = 12 x 16 in, so 47.5 units make an inch. */
  var K = 3, SW = Shirt.VIEW.w * K, SH = Shirt.VIEW.h * K, UNITS_PER_INCH = 47.5;
  var KEY = 'print-tees-design-v1';
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ''));
  var PRINT_PX = IOS ? 3000 : 3600; /* iPhones cap canvas size, so the print file is a little smaller there */

  var FONTS = [
    { name: 'Anton', w: 400 }, { name: 'Bebas Neue', w: 400 }, { name: 'Archivo Black', w: 400 }, { name: 'Oswald', w: 600 },
    { name: 'Bangers', w: 400 }, { name: 'Righteous', w: 400 }, { name: 'Permanent Marker', w: 400 }, { name: 'Pacifico', w: 400 },
    { name: 'Lobster', w: 400 }, { name: 'Caveat', w: 700 }, { name: 'Playfair Display', w: 800 }, { name: 'Courier Prime', w: 700 }
  ];
  function font(name) { for (var i = 0; i < FONTS.length; i++) if (FONTS[i].name === name) return FONTS[i]; return FONTS[0]; }

  var INKS = [
    { name: 'Black', hex: '#151412' }, { name: 'White', hex: '#FFFFFF' }, { name: 'Red', hex: '#E5261F' }, { name: 'Orange', hex: '#FF4A1C' },
    { name: 'Yellow', hex: '#FFC928' }, { name: 'Green', hex: '#1F9D55' }, { name: 'Blue', hex: '#1F3BFF' }, { name: 'Navy', hex: '#1F2A44' },
    { name: 'Purple', hex: '#7A3FF2' }, { name: 'Pink', hex: '#F25FA6' }, { name: 'Gray', hex: '#8A8F98' }, { name: 'Gold', hex: '#C9A227' }
  ];

  function burst(points, outer, inner) {
    var d = '';
    for (var i = 0; i < points * 2; i++) {
      var r = i % 2 ? inner : outer, a = Math.PI * i / points - Math.PI / 2;
      d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  var STAR = burst(5, 47, 19.5);
  var SHIELD = 'M50 4 L90 18 V50 C90 72 72 88 50 96 C28 88 10 72 10 50 V18 Z';
  var SHAPES = [
    { name: 'Star', d: STAR },
    { name: 'Heart', d: 'M50 88 C20 66 5 48 5 30 C5 16 16 6 29 6 C38 6 46 11 50 19 C54 11 62 6 71 6 C84 6 95 16 95 30 C95 48 80 66 50 88 Z' },
    { name: 'Lightning bolt', d: 'M58 4 L18 56 L44 56 L36 96 L82 40 L54 40 Z' },
    { name: 'Circle', d: 'M50 5 A45 45 0 1 0 50 95 A45 45 0 1 0 50 5 Z' },
    { name: 'Ring', d: 'M50 5 A45 45 0 1 0 50 95 A45 45 0 1 0 50 5 Z M50 20 A30 30 0 1 0 50 80 A30 30 0 1 0 50 20 Z', evenodd: true },
    { name: 'Burst', d: burst(14, 47, 37) },
    { name: 'Banner', d: 'M5 30 H95 L83 50 L95 70 H5 L17 50 Z' },
    { name: 'Mountains', d: 'M4 88 L36 28 L50 50 L64 22 L96 88 Z' },
    { name: 'Pine tree', d: 'M50 4 L74 36 H62 L82 62 H66 L88 88 H56 V98 H44 V88 H12 L34 62 H18 L38 36 H26 Z' },
    { name: 'Crown', d: 'M8 80 L4 28 L30 50 L50 16 L70 50 L96 28 L92 80 Z' },
    { name: 'Flame', d: 'M50 4 C56 26 80 38 80 62 C80 82 66 96 50 96 C34 96 20 82 20 62 C20 48 28 40 34 30 C36 42 42 46 46 46 C42 30 44 16 50 4 Z' },
    { name: 'Shield', d: SHIELD },
    { name: 'Arrow', d: 'M4 40 H60 V18 L96 50 L60 82 V60 H4 Z' },
    { name: 'Diamond', d: 'M50 4 L96 50 L50 96 L4 50 Z' },
    { name: 'Moon', d: 'M62 6 A45 45 0 1 0 94 62 A36 36 0 0 1 62 6 Z' },
    { name: 'Smiley', d: 'M50 5 A45 45 0 1 0 50 95 A45 45 0 1 0 50 5 Z M35 30 A7 7 0 1 0 35 44 A7 7 0 1 0 35 30 Z M65 30 A7 7 0 1 0 65 44 A7 7 0 1 0 65 30 Z M26 56 Q50 86 74 56 Q50 70 26 56 Z', evenodd: true }
  ];

  /* ---------- state ---------- */
  function fresh() {
    return { v: 1, style: 'classic', color: '#212642', side: 'front', designs: { front: null, back: null }, sizes: { S: 0, M: 1, L: 0, XL: 0, '2XL': 0, '3XL': 0 }, started: false };
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1 && s.designs && s.sizes) { s.side = 'front'; return s; }
    } catch (e) { /* private mode or bad data: start clean */ }
    return null;
  }
  var state = load() || fresh();
  /* A saved shirt keeps its color only if that style still comes in it; otherwise it takes the closest one. */
  state.style = Cat.style(state.style).id;
  state.color = Cat.nearestColor(state.style, state.color).hex;
  var saveFailed = false;
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      if (saveFailed) { saveFailed = false; $('#saved').textContent = 'Your design saves in this browser on its own.'; }
    } catch (e) {
      if (!saveFailed) toast('This design is too big to save in the browser. Download a picture before you leave.');
      saveFailed = true;
      $('#saved').textContent = 'Not saved: the design is too big for this browser to keep. Download it before you leave.';
    }
  }

  function area(side) {
    var a = Shirt.AREA[side || state.side];
    return { x: a.x * K, y: a.y * K, w: a.w * K, h: a.h * K };
  }
  function inks() {
    var dark = Shirt.isDark(state.color);
    return { main: dark ? '#FFFFFF' : '#151412', pop: dark ? '#FFC928' : '#FF4A1C' };
  }
  function hasArt(side) { var d = state.designs[side]; return !!(d && d.objects && d.objects.length); }

  /* ---------- canvas ---------- */
  F.Object.prototype.set({
    transparentCorners: false, cornerColor: '#FFFFFF', cornerStrokeColor: '#151412', borderColor: '#FF4A1C',
    cornerSize: 13, touchCornerSize: 30, cornerStyle: 'circle', borderScaleFactor: 2, padding: 8
  });
  var canvas = new F.Canvas('c', {
    width: 300, height: 320, preserveObjectStacking: true, controlsAboveOverlay: true, allowTouchScrolling: true,
    selectionColor: 'rgba(255,74,28,.12)', selectionBorderColor: '#FF4A1C', selectionLineWidth: 1.5, targetFindTolerance: 6
  });
  var stage = $('#stage'), busy = false;

  function fit() {
    var w = stage.clientWidth;
    if (!w) return;
    canvas.setDimensions({ width: w, height: Math.round(w * SH / SW) });
    canvas.setZoom(w / SW);
    canvas.requestRenderAll();
  }
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(stage);
  window.addEventListener('resize', fit);

  function applyClip() {
    var a = area();
    canvas.clipPath = new F.Rect({ left: a.x, top: a.y, width: a.w, height: a.h, absolutePositioned: true, excludeFromExport: true });
  }
  /* Corner handles only, so nothing gets squashed out of shape. */
  function prep(o) { o.setControlsVisibility({ mt: false, mb: false, ml: false, mr: false }); return o; }

  function drawShirt() {
    var st = Cat.style(state.style), a = Shirt.AREA[state.side], V = Shirt.VIEW;
    $('#shirt').innerHTML = Shirt.svg({ shape: st.shape, side: state.side, color: state.color });
    var g = $('#guide');
    g.style.left = (a.x / V.w * 100) + '%'; g.style.top = (a.y / V.h * 100) + '%';
    g.style.width = (a.w / V.w * 100) + '%'; g.style.height = (a.h / V.h * 100) + '%';
    g.classList.toggle('on-dark', Shirt.isDark(state.color));
    var cl = $('#centerline');
    cl.style.left = '50%'; cl.style.top = g.style.top; cl.style.height = g.style.height;
  }

  /* ---------- history (one stack per side) ---------- */
  var hist = { front: { stack: [], i: -1 }, back: { stack: [], i: -1 } };
  function snap() { return JSON.stringify(state.designs[state.side]); }
  function syncSide() {
    var j = canvas.toJSON(['kind']);
    delete j.clipPath;
    state.designs[state.side] = j.objects.length ? j : null;
  }
  function commit() {
    if (busy) return;
    syncSide();
    var h = hist[state.side], s = snap();
    if (h.stack[h.i] !== s) {
      h.stack = h.stack.slice(0, h.i + 1);
      h.stack.push(s);
      if (h.stack.length > 25) h.stack.shift();
      h.i = h.stack.length - 1;
    }
    state.started = true;
    save();
    refreshAll();
  }
  var soon;
  function commitSoon() { clearTimeout(soon); soon = setTimeout(commit, 350); }
  function step(dir) {
    var h = hist[state.side];
    if (h.i + dir < 0 || h.i + dir >= h.stack.length) return;
    clearTimeout(soon);
    h.i += dir;
    state.designs[state.side] = JSON.parse(h.stack[h.i]);
    loadSide(save);
  }

  function loadSide(done) {
    busy = true;
    canvas.discardActiveObject();
    var d = state.designs[state.side];
    canvas.loadFromJSON(JSON.stringify(d || { objects: [] }), function () {
      applyClip();
      canvas.getObjects().forEach(prep);
      busy = false;
      canvas.requestRenderAll();
      refreshSel();
      refreshAll();
      if (done) done();
    });
  }

  function setSide(side) {
    if (side === state.side) return;
    clearTimeout(soon);
    syncSide();
    state.side = side;
    drawShirt();
    var h = hist[side];
    if (h.i < 0) { h.stack = [snap()]; h.i = 0; }
    loadSide(save);
  }

  /* ---------- adding things ---------- */
  function add(o) {
    prep(o);
    canvas.add(o);
    canvas.setActiveObject(o);
    canvas.requestRenderAll();
    commit();
  }
  function textObj(text, f, size, extra) {
    var o = { originX: 'center', originY: 'center', fontFamily: f.name, fontWeight: f.w, fontSize: size, textAlign: 'center', lineHeight: 1.02, kind: 'text', lockScalingFlip: true };
    for (var k in extra) o[k] = extra[k];
    return new F.IText(text, o);
  }
  function pathObj(shape, size, extra) {
    var o = { originX: 'center', originY: 'center', kind: 'art', fillRule: shape.evenodd ? 'evenodd' : 'nonzero' };
    for (var k in extra) o[k] = extra[k];
    var p = new F.Path(shape.d, o);
    p.scale(size / Math.max(p.width, p.height));
    return p;
  }
  function addText() {
    var a = area(), n = canvas.getObjects().length;
    add(textObj('YOUR TEXT', FONTS[0], 130, { left: a.x + a.w / 2, top: a.y + a.h * (0.22 + 0.13 * (n % 5)), fill: inks().main }));
    var words = $('#tx-words');
    if (window.matchMedia('(min-width:760px)').matches) { words.focus(); words.select(); }
  }
  function addShape(shape) {
    var a = area(), n = canvas.getObjects().length;
    add(pathObj(shape, 250, { left: a.x + a.w / 2 + (n % 3 - 1) * 24, top: a.y + a.h * 0.42 + (n % 4) * 22, fill: inks().pop }));
  }

  function placeUpload(o) {
    var a = area();
    var s = Math.min(a.w * 0.8 / o.width, a.h * 0.6 / o.height);
    /* A small picture is not blown up to fill the shirt: it starts no bigger than it can print well (120 dots per inch), but never tiny. */
    if (o.type === 'image') s = Math.min(s, Math.max(UNITS_PER_INCH / 120, 220 / o.width));
    o.set({ kind: 'upload', originX: 'center', originY: 'center', left: a.x + a.w / 2, top: a.y + a.h * 0.4 });
    o.scale(s);
    add(o);
  }
  /* Big photos are scaled down to 2400 px on the long side so the design still fits in browser storage. */
  function shrink(url, type, done) {
    var img = new Image();
    img.onload = function () {
      var max = 2400, w = img.naturalWidth, h = img.naturalHeight, r = Math.min(1, max / Math.max(w, h));
      if (r === 1 && url.length < 1400000) return done(url);
      var c = document.createElement('canvas');
      c.width = Math.round(w * r); c.height = Math.round(h * r);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      done(type === 'image/jpeg' ? c.toDataURL('image/jpeg', 0.9) : c.toDataURL('image/png'));
    };
    img.onerror = function () { toast('That picture would not open. Try a different file.'); };
    img.src = url;
  }
  function addFile(file) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) return toast('Use a PNG, JPG, WebP or SVG file.');
    if (file.size > 25 * 1024 * 1024) return toast('That file is over 25 MB. Try a smaller one.');
    var reader = new FileReader();
    reader.onload = function () {
      var url = String(reader.result);
      if (file.type === 'image/svg+xml') {
        F.loadSVGFromURL(url, function (objects, options) {
          if (!objects || !objects.length) return toast('That SVG would not open. Try saving it as a PNG.');
          placeUpload(F.util.groupSVGElements(objects, options));
        });
      } else {
        shrink(url, file.type, function (small) {
          F.Image.fromURL(small, function (img) {
            if (!img || !img.width) return toast('That picture would not open. Try a different file.');
            placeUpload(img);
          });
        });
      }
    };
    reader.onerror = function () { toast('That file would not open. Try again.'); };
    reader.readAsDataURL(file);
  }

  /* ---------- starter layouts ---------- */
  function fitWidth(o, max) { if (o.getScaledWidth() > max) o.scale(max / o.width); return o; }
  var LAYOUTS = [
    { name: 'Team', build: function (a, k) {
      var cx = a.x + a.w / 2;
      return [
        textObj('EST. 2027', font('Oswald'), 44, { left: cx, top: a.y + 150, fill: k.pop, charSpacing: 400 }),
        fitWidth(textObj('YOUR TEAM', font('Anton'), 150, { left: cx, top: a.y + 262, fill: k.main }), 520),
        new F.Rect({ left: cx, top: a.y + 362, width: 330, height: 10, rx: 5, ry: 5, originX: 'center', originY: 'center', fill: k.pop, kind: 'art' }),
        textObj('ATHLETICS', font('Oswald'), 54, { left: cx, top: a.y + 418, fill: k.main, charSpacing: 500 })
      ];
    } },
    { name: 'Reunion', build: function (a, k) {
      var cx = a.x + a.w / 2;
      return [
        fitWidth(textObj('YOUR FAMILY', font('Archivo Black'), 70, { left: cx, top: a.y + 170, fill: k.main }), 520),
        fitWidth(textObj('Reunion', font('Pacifico'), 160, { left: cx, top: a.y + 300, fill: k.pop }), 520),
        textObj('SUMMER 2027', font('Oswald'), 46, { left: cx, top: a.y + 440, fill: k.main, charSpacing: 500 }),
        pathObj({ d: STAR }, 44, { left: cx - 84, top: a.y + 522, fill: k.pop }),
        pathObj({ d: STAR }, 44, { left: cx, top: a.y + 522, fill: k.pop }),
        pathObj({ d: STAR }, 44, { left: cx + 84, top: a.y + 522, fill: k.pop })
      ];
    } },
    { name: 'Badge', build: function (a, k) {
      var cx = a.x + a.w / 2;
      return [
        pathObj({ d: SHIELD }, 420, { left: cx, top: a.y + 300, fill: k.main }),
        pathObj({ d: STAR }, 80, { left: cx, top: a.y + 196, fill: k.pop }),
        textObj('CREW', font('Bebas Neue'), 150, { left: cx, top: a.y + 322, fill: state.color }),
        textObj('YOUR NAME HERE', font('Oswald'), 48, { left: cx, top: a.y + 590, fill: k.main, charSpacing: 300 })
      ];
    } },
    { name: 'Party', build: function (a, k) {
      var cx = a.x + a.w / 2;
      return [
        fitWidth(textObj('BIRTHDAY', font('Bangers'), 160, { left: cx, top: a.y + 230, fill: k.pop, angle: -5 }), 510),
        textObj('CREW', font('Bangers'), 210, { left: cx, top: a.y + 390, fill: k.main, angle: -5 }),
        pathObj({ d: STAR }, 76, { left: cx - 200, top: a.y + 110, fill: k.pop, angle: -12 }),
        pathObj({ d: STAR }, 56, { left: cx + 205, top: a.y + 500, fill: k.pop, angle: 14 }),
        textObj('YOUR NAME 2027', font('Oswald'), 44, { left: cx, top: a.y + 560, fill: k.main, charSpacing: 300 })
      ];
    } }
  ];
  function useLayout(l) {
    busy = true;
    canvas.discardActiveObject();
    canvas.remove.apply(canvas, canvas.getObjects().slice());
    l.build(area(), inks()).forEach(function (o) { canvas.add(prep(o)); });
    busy = false;
    canvas.requestRenderAll();
    commit();
    refreshSel();
  }
  function drawLayoutThumbs() {
    var box = $('#layouts');
    box.innerHTML = '';
    var a = { x: 0, y: 0, w: 570, h: 760 };
    LAYOUTS.forEach(function (l) {
      var sc = new F.StaticCanvas(null, { width: a.w, height: a.h, enableRetinaScaling: false, backgroundColor: state.color });
      l.build(a, inks()).forEach(function (o) { sc.add(o); });
      sc.renderAll();
      var b = document.createElement('button');
      b.type = 'button';
      var img = new Image();
      img.alt = '';
      img.src = sc.toCanvasElement(0.4).toDataURL('image/png');
      sc.dispose();
      b.appendChild(img);
      b.appendChild(document.createTextNode(l.name));
      b.addEventListener('click', function () { useLayout(l); toast(l.name + ' layout added. Tap the words to change them.'); });
      box.appendChild(b);
    });
  }

  /* ---------- pictures and print files ---------- */
  /* One side of the design, cropped to the print area, see-through background. */
  function renderSide(side, width) {
    return new Promise(function (resolve) {
      var a = area(side), sc = new F.StaticCanvas(null, { width: a.w, height: a.h, enableRetinaScaling: false });
      var out = function () { var el = sc.toCanvasElement(width / a.w, { left: a.x, top: a.y, width: a.w, height: a.h }); sc.dispose(); resolve(el); };
      var d = state.designs[side];
      if (!d) return out();
      sc.loadFromJSON(JSON.stringify(d), function () { sc.renderAll(); out(); });
    });
  }
  function svgImage(svg) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  /* The shirt with the design on it, as a picture. */
  function mockup(side, width) {
    var V = Shirt.VIEW, a = Shirt.AREA[side], s = width / V.w;
    var svg = Shirt.svg({ shape: Cat.style(state.style).shape, side: side, color: state.color, standalone: true });
    return Promise.all([svgImage(svg), renderSide(side, Math.round(a.w * s))]).then(function (r) {
      var c = document.createElement('canvas');
      c.width = width; c.height = Math.round(V.h * s);
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#F4EFE4';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(r[0], 0, 0, c.width, c.height);
      ctx.drawImage(r[1], a.x * s, a.y * s);
      return c;
    });
  }
  function download(el, name) {
    el.toBlob(function (blob) {
      if (!blob) return toast('The download did not work. Try again.');
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(link.href); }, 5000);
    }, 'image/png');
  }
  function artSides() { return ['front', 'back'].filter(hasArt); }
  function downloadPicture() {
    syncSide();
    var side = hasArt(state.side) ? state.side : (artSides()[0] || state.side);
    mockup(side, 1400).then(function (c) { download(c, 'shirt-' + side + '.png'); toast('Picture downloaded.'); })
      .catch(function () { toast('The picture did not work. Try again.'); });
  }
  function downloadPrint() {
    syncSide();
    var sides = artSides();
    if (!sides.length) return toast('Add something to your shirt first.');
    sides.forEach(function (side, i) {
      setTimeout(function () {
        renderSide(side, PRINT_PX).then(function (c) { download(c, 'print-file-' + side + '-' + c.width + 'x' + c.height + '.png'); });
      }, i * 700);
    });
    toast(sides.length > 1 ? 'Two print files on the way, front and back.' : 'Print file downloaded.');
  }

  /* ---------- small UI helpers ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3600);
  }
  function sameHex(a, b) { return String(a || '').toLowerCase() === String(b || '').toLowerCase(); }
  /* A row of round color buttons, with an "any color" picker on the end. Returns a function that marks the current color. */
  function swatches(box, list, pick, custom) {
    list.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'swatch'; b.style.background = c.hex; b.dataset.hex = c.hex;
      b.title = c.name; b.setAttribute('aria-label', c.name); b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { pick(c.hex, true); });
      box.appendChild(b);
    });
    var input;
    if (custom) {
      var l = document.createElement('label');
      l.className = 'swatch-custom'; l.title = 'Any color';
      input = document.createElement('input');
      input.type = 'color'; input.setAttribute('aria-label', 'Pick any color');
      input.addEventListener('input', function () { pick(input.value.toUpperCase(), false); });
      l.appendChild(input);
      box.appendChild(l);
    }
    return function mark(hex) {
      $$('button', box).forEach(function (b) { b.setAttribute('aria-pressed', String(sameHex(b.dataset.hex, hex))); });
      if (input && /^#[0-9a-f]{6}$/i.test(hex || '')) input.value = hex;
    };
  }
  function openTab(name) {
    $$('.tabs [role=tab]').forEach(function (t) {
      var on = t.id === 't-' + name;
      t.setAttribute('aria-selected', String(on));
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  function active() { return canvas.getActiveObject(); }
  function single() { var o = active(); return o && o.type !== 'activeSelection' ? o : null; }
  function isText(o) { return !!o && o.kind === 'text'; }

  /* ---------- panels ---------- */
  /* Each style comes in its own colors, so the color row is redrawn when the style changes. */
  var markShirt = function () {};
  function drawColors() {
    $('#colors').innerHTML = '';
    markShirt = swatches($('#colors'), Cat.style(state.style).colors, function (hex) {
      state.color = hex;
      drawShirt(); drawLayoutThumbs(); save(); refreshAll();
    });
  }
  drawColors();
  Cat.STYLES.forEach(function (st) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'style-opt'; b.dataset.id = st.id;
    b.innerHTML = '<b>' + st.name + '</b><i>' + Cat.money(st.cents) + '</i><small>' + st.blurb + ' ' + st.blank + ', ' + st.colors.length + ' colors.</small>';
    b.addEventListener('click', function () {
      if (state.style === st.id) return;
      var before = Cat.colorName(state.color, state.style);
      state.style = st.id;
      state.color = Cat.nearestColor(st.id, state.color).hex;
      var after = Cat.colorName(state.color, st.id);
      drawColors(); drawShirt(); drawLayoutThumbs(); save(); refreshAll();
      if (after !== before) toast(st.name + ' does not come in ' + before + ', so it is now ' + after + '.');
    });
    $('#styles').appendChild(b);
  });

  function setText(props, now) {
    var o = single();
    if (!isText(o)) return;
    o.set(props);
    o.setCoords();
    canvas.requestRenderAll();
    if (now) commit(); else commitSoon();
  }
  FONTS.forEach(function (f) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = f.name; b.dataset.font = f.name;
    b.style.fontFamily = '"' + f.name + '"'; b.style.fontWeight = f.w;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { setText({ fontFamily: f.name, fontWeight: f.w }, true); refreshSel(); });
    $('#fonts').appendChild(b);
  });
  var markTextColor = swatches($('#tx-colors'), INKS, function (hex, now) { setText({ fill: hex }, now); markTextColor(hex); }, true);
  var markStrokeColor = swatches($('#tx-stroke-colors'), INKS, function (hex, now) { setText({ stroke: hex }, now); markStrokeColor(hex); }, true);
  var markArtColor = swatches($('#art-colors'), INKS, function (hex, now) {
    var o = single();
    if (!o || o.kind !== 'art') return;
    o.set('fill', hex);
    canvas.requestRenderAll();
    if (now) commit(); else commitSoon();
    markArtColor(hex);
  }, true);

  $('#tx-words').addEventListener('input', function () { setText({ text: this.value }); });
  $('#tx-size').addEventListener('input', function () { setText({ fontSize: +this.value, scaleX: 1, scaleY: 1 }); $('#tx-size-out').textContent = this.value; });
  $('#tx-space').addEventListener('input', function () { setText({ charSpacing: +this.value }); $('#tx-space-out').textContent = Math.round(this.value / 10); });
  $('#tx-stroke').addEventListener('input', function () {
    var w = +this.value, o = single();
    if (!isText(o)) return;
    var color = o.stroke || (sameHex(o.fill, '#FFFFFF') ? '#151412' : '#FFFFFF');
    setText({ strokeWidth: w, stroke: w ? color : null, paintFirst: 'stroke', strokeLineJoin: 'round' });
    $('#tx-stroke-out').textContent = w || 'Off';
    $('#tx-stroke-colors-wrap').hidden = !w;
    markStrokeColor(color);
  });
  $$('#tx-align button').forEach(function (b) {
    b.addEventListener('click', function () { setText({ textAlign: b.dataset.align }, true); refreshSel(); });
  });
  $('#add-text').addEventListener('click', addText);

  SHAPES.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button'; b.title = s.name; b.setAttribute('aria-label', 'Add ' + s.name.toLowerCase());
    b.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="' + s.d + '"' + (s.evenodd ? ' fill-rule="evenodd"' : '') + '/></svg>';
    b.addEventListener('click', function () { addShape(s); });
    $('#shapes').appendChild(b);
  });
  $('#file').addEventListener('change', function () { addFile(this.files[0]); this.value = ''; });

  $$('.tabs [role=tab]').forEach(function (t) { t.addEventListener('click', function () { openTab(t.id.slice(2)); }); });
  $$('[data-side]').forEach(function (b) { b.addEventListener('click', function () { setSide(b.dataset.side); }); });

  /* ---------- selection ---------- */
  function dpiWarning(o) {
    var w = $('#dpi-warn');
    if (!o || o.kind !== 'upload' || o.type !== 'image') { w.hidden = true; return; }
    var dpi = Math.round(UNITS_PER_INCH / o.scaleX);
    w.hidden = dpi >= 120;
    if (dpi < 120) w.textContent = 'Heads up: at this size the picture prints at about ' + dpi + ' dots per inch, so it may look soft. Make it smaller on the shirt or upload a bigger file.';
  }
  function refreshSel() {
    var a = active(), o = single();
    $$('#selbar button').forEach(function (b) {
      var act = b.dataset.act;
      b.disabled = !a || (!o && act !== 'del' && act !== 'center');
    });
    var text = isText(o);
    $('#text-edit').hidden = !text;
    $('#text-empty').hidden = text;
    $('#art-color').hidden = !(o && o.kind === 'art' && typeof o.fill === 'string');
    dpiWarning(o);
    if (text) {
      if (document.activeElement !== $('#tx-words')) $('#tx-words').value = o.text;
      $$('#fonts button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.font === o.fontFamily)); });
      markTextColor(o.fill);
      var size = Math.round(o.fontSize * o.scaleX);
      $('#tx-size').value = size; $('#tx-size-out').textContent = size;
      $('#tx-space').value = o.charSpacing || 0; $('#tx-space-out').textContent = Math.round((o.charSpacing || 0) / 10);
      var sw = o.stroke ? (o.strokeWidth || 0) : 0;
      $('#tx-stroke').value = sw; $('#tx-stroke-out').textContent = sw || 'Off';
      $('#tx-stroke-colors-wrap').hidden = !sw;
      if (sw) markStrokeColor(o.stroke);
      $$('#tx-align button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.align === o.textAlign)); });
      openTab('text');
    } else if (o && (o.kind === 'art' || o.kind === 'upload')) {
      if (o.kind === 'art') markArtColor(o.fill);
      openTab('art');
    }
    var hint = 'Tap anything on the shirt to move, resize or change it.';
    if (!canvas.getObjects().length) hint = 'This side is blank. Add text, art or a layout to get going.';
    else if (text) hint = 'Drag to move. Pull a corner to resize. Double-tap to type right on the shirt.';
    else if (a) hint = 'Drag to move. Pull a corner to resize, or the top handle to turn it.';
    $('#hint').textContent = hint;
  }
  canvas.on('selection:created', refreshSel);
  canvas.on('selection:updated', refreshSel);
  canvas.on('selection:cleared', refreshSel);
  canvas.on('object:modified', function () { commit(); refreshSel(); });
  canvas.on('object:scaling', function (e) { dpiWarning(e.target); });
  canvas.on('text:changed', function (e) { if (e.target === single()) $('#tx-words').value = e.target.text; commitSoon(); });
  canvas.on('text:editing:exited', commit);

  /* Snap to the middle of the print area, with a line to show it. */
  canvas.on('object:moving', function (e) {
    var o = e.target, c = o.getCenterPoint(), a = area(), mid = a.x + a.w / 2, on = Math.abs(c.x - mid) < 12;
    if (on) o.setPositionByOrigin(new F.Point(mid, c.y), 'center', 'center');
    $('#centerline').hidden = !on;
  });
  canvas.on('mouse:up', function () { $('#centerline').hidden = true; });

  var ACTS = {
    dup: function (o) {
      if (!o || o.type === 'activeSelection') return;
      o.clone(function (c) { c.set({ left: o.left + 36, top: o.top + 36 }); add(c); }, ['kind']);
    },
    center: function (o) {
      var a = area(), mid = a.x + a.w / 2;
      o.setPositionByOrigin(new F.Point(mid, o.getCenterPoint().y), 'center', 'center');
      o.setCoords(); canvas.requestRenderAll(); commit();
    },
    fwd: function (o) { canvas.bringForward(o); canvas.requestRenderAll(); commit(); },
    back: function (o) { canvas.sendBackwards(o); canvas.requestRenderAll(); commit(); },
    flip: function (o) { o.set('flipX', !o.flipX); canvas.requestRenderAll(); commit(); },
    del: function () {
      var list = canvas.getActiveObjects().slice();
      canvas.discardActiveObject();
      list.forEach(function (x) { canvas.remove(x); });
      canvas.requestRenderAll(); commit(); refreshSel();
    }
  };
  $$('#selbar button').forEach(function (b) {
    b.addEventListener('click', function () { var o = active(); if (o) ACTS[b.dataset.act](o); });
  });
  $('#undo').addEventListener('click', function () { step(-1); });
  $('#redo').addEventListener('click', function () { step(1); });

  document.addEventListener('keydown', function (e) {
    var t = e.target, tagName = t && t.tagName;
    if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT' || $('#review-dialog').open) return;
    var o = active();
    if (o && o.isEditing) return;
    var mod = e.metaKey || e.ctrlKey, key = e.key;
    if (mod && key.toLowerCase() === 'z') { e.preventDefault(); step(e.shiftKey ? 1 : -1); return; }
    if (mod && key.toLowerCase() === 'y') { e.preventDefault(); step(1); return; }
    if (!o) return;
    if (mod && key.toLowerCase() === 'd') { e.preventDefault(); ACTS.dup(o); return; }
    if (key === 'Delete' || key === 'Backspace') { e.preventDefault(); ACTS.del(); return; }
    var move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
    if (move) {
      e.preventDefault();
      var by = e.shiftKey ? 30 : 4;
      o.set({ left: o.left + move[0] * by, top: o.top + move[1] * by });
      o.setCoords(); canvas.requestRenderAll(); commitSoon();
    }
  });

  /* Drag a file onto the shirt. */
  ['dragenter', 'dragover'].forEach(function (n) {
    stage.addEventListener(n, function (e) {
      if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { e.preventDefault(); stage.classList.add('drag'); }
    });
  });
  stage.addEventListener('dragleave', function (e) { if (!stage.contains(e.relatedTarget)) stage.classList.remove('drag'); });
  stage.addEventListener('drop', function (e) {
    if (!e.dataTransfer || !e.dataTransfer.files.length) return;
    e.preventDefault();
    stage.classList.remove('drag');
    addFile(e.dataTransfer.files[0]);
  });

  /* ---------- order ---------- */
  Cat.SIZES.forEach(function (size) {
    var d = document.createElement('div');
    d.className = 'size'; d.dataset.size = size;
    d.innerHTML = '<b>' + size + '</b><span class="stepper"><button type="button" aria-label="One less ' + size + '">&minus;</button>' +
      '<input type="number" inputmode="numeric" min="0" max="999" aria-label="How many ' + size + '"><button type="button" aria-label="One more ' + size + '">+</button></span>';
    var input = $('input', d), btns = $$('button', d);
    function setQty(n) {
      n = Math.max(0, Math.min(999, Math.floor(Number(n)) || 0));
      state.sizes[size] = n;
      save(); refreshAll();
    }
    btns[0].addEventListener('click', function () { setQty((state.sizes[size] || 0) - 1); });
    btns[1].addEventListener('click', function () { setQty((state.sizes[size] || 0) + 1); });
    input.addEventListener('change', function () { setQty(input.value); });
    $('#sizes').appendChild(d);
  });

  function price() { return Cat.calc({ style: state.style, sizes: state.sizes, back: hasArt('front') && hasArt('back') }); }
  function printLabel() {
    var f = hasArt('front'), b = hasArt('back');
    return f && b ? 'Front and back print' : b ? 'Back print' : f ? 'Front print' : 'No design yet';
  }
  function sumRows(r) {
    if (!r.qty) return '<dt>Pick at least one size.</dt><dd></dd>';
    var h = r.lines.map(function (l) { return '<dt>' + l.qty + ' &times; ' + l.size + ' at ' + Cat.money(l.each) + '</dt><dd>' + Cat.money(l.cents) + '</dd>'; }).join('');
    if (r.pct) h += '<dt class="off">' + r.pct + '% off for ' + r.qty + ' shirts</dt><dd class="off">' + Cat.money(-r.discount) + '</dd>';
    h += '<dt>Shipping in the US</dt><dd>' + Cat.money(r.shipping) + '</dd>';
    h += '<dt class="tot">Total</dt><dd class="tot">' + Cat.money(r.due) + '</dd>';
    return h;
  }
  function refreshAll() {
    var r = price(), st = Cat.style(state.style), h = hist[state.side];
    $('#bar-total').textContent = Cat.money(r.due);
    $('#order-what').textContent = st.name + ' \u00b7 ' + Cat.colorName(state.color, state.style) + ' \u00b7 ' + printLabel() + (r.back ? ' (+' + Cat.money(Cat.BACK_PRINT_CENTS) + ' a shirt)' : '');
    $('#sum').innerHTML = sumRows(r);
    var n = $('#nudge');
    n.hidden = !(r.qty && r.next);
    if (r.qty && r.next) { var more = r.next.min - r.qty; n.textContent = 'Add ' + more + ' more shirt' + (more === 1 ? '' : 's') + ' and every shirt is ' + r.next.pct + '% off.'; }
    $$('#sizes .size').forEach(function (d) {
      var q = state.sizes[d.dataset.size] || 0;
      $('input', d).value = q;
      d.classList.toggle('has', q > 0);
    });
    $$('#styles .style-opt').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.id === state.style)); });
    markShirt(state.color);
    $('#color-name').textContent = Cat.colorName(state.color, state.style);
    $$('[data-side]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.side === state.side)); });
    $('[data-back-dot]').hidden = !hasArt('back');
    $('#undo').disabled = h.i <= 0;
    $('#redo').disabled = h.i >= h.stack.length - 1;
  }

  function openReview() {
    clearTimeout(soon);
    syncSide();
    var sides = artSides(), r = price();
    if (!sides.length) return toast('Add something to your shirt first.');
    if (!r.qty) return toast('Pick at least one size first.');
    var shots = $('#review-shots');
    shots.innerHTML = '';
    shots.classList.toggle('two', sides.length > 1);
    sides.forEach(function (side) {
      var fig = document.createElement('figure'), img = new Image(), cap = document.createElement('figcaption');
      img.alt = 'Your shirt, ' + side;
      cap.textContent = side;
      fig.appendChild(img); fig.appendChild(cap); shots.appendChild(fig);
      mockup(side, 900).then(function (c) { img.src = c.toDataURL('image/jpeg', 0.9); });
    });
    $('#review-sum').innerHTML = '<dt>Shirt</dt><dd>' + r.style.name + ' (' + r.style.blank + ')</dd><dt>Color</dt><dd>' + Cat.colorName(state.color, state.style) + '</dd><dt>Print</dt><dd>' + printLabel() + '</dd>' + sumRows(r);
    var msg = $('#order-msg');
    msg.textContent = ''; msg.className = 'form-msg';
    var dlg = $('#review-dialog');
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  $('#review').addEventListener('click', openReview);
  $('#review2').addEventListener('click', openReview);
  $('#dl-mock').addEventListener('click', function () {
    syncSide();
    if (!artSides().length) return toast('Add something to your shirt first.');
    downloadPicture();
  });
  $('#dl-mock2').addEventListener('click', downloadPicture);
  $('#dl-print').addEventListener('click', downloadPrint);
  $('#order-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#order-msg');
    var name = f.elements.name.value.trim(), email = f.elements.email.value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.className = 'form-msg err';
      msg.textContent = !name ? 'Add your name so we know who the order is for.' : 'That email does not look right. Check it and try again.';
      (name ? f.elements.email : f.elements.name).focus();
      return;
    }
    msg.className = 'form-msg ok';
    msg.textContent = 'This is a demo, so nothing was sent and you were not charged. On the live site this is where your design, sizes and contact details go to the shop.';
    msg.focus();
  });
  $('#reset').addEventListener('click', function () {
    if (!window.confirm('Start over? This clears the front and the back of the shirt.')) return;
    clearTimeout(soon);
    var keep = { style: state.style, color: state.color };
    state = fresh();
    state.style = keep.style; state.color = keep.color; state.started = true;
    hist = { front: { stack: ['null'], i: 0 }, back: { stack: [], i: -1 } };
    drawShirt();
    loadSide(save);
  });

  /* ---------- start ---------- */
  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var all = Promise.all(FONTS.map(function (f) { return document.fonts.load(f.w + ' 40px "' + f.name + '"', 'Aa1').catch(function () {}); }));
    return Promise.race([all, new Promise(function (r) { setTimeout(r, 5000); })]);
  }
  drawShirt();
  fit();
  refreshAll();
  fontsReady().then(function () {
    if (F.util.clearFabricFontCache) F.util.clearFabricFontCache();
    $('#loading').hidden = true;
    drawLayoutThumbs();
    var first = !state.started && !hasArt('front') && !hasArt('back');
    loadSide(function () {
      if (first) useLayout(LAYOUTS[0]);
      hist[state.side] = { stack: [snap()], i: 0 };
      refreshAll();
    });
  });

  /* For checks from the console. */
  window.TeeDesigner = { canvas: canvas, state: function () { return state; }, renderSide: renderSide, mockup: mockup };
})();
