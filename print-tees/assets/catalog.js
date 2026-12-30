/* Print on Demand T-Shirts: shirt styles, colors and prices.
   One list for the whole site, so the price table on the front page and the live price in the
   design app can never disagree.
   The shirts, their colors and sizes follow the print supplier's catalog as checked on 2026-12-29:
   every color listed here comes in every size from S to 3XL. The prices are SAMPLES for the shop
   to set; shipping is the supplier's flat rate inside the United States. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TeeCatalog = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function c(name, hex) { return { name: name, hex: hex }; }

  var STYLES = [
    { id: 'classic', name: 'Classic tee', blank: 'Bella+Canvas 3001', shape: 'tee', cents: 2200,
      blurb: 'The everyday shirt. Soft, light and easy to wear.',
      colors: [c('White', '#FFFFFF'), c('Black', '#1B1B1B'), c('Athletic Heather', '#CECECC'), c('Navy', '#212642'),
        c('True Royal', '#01408D'), c('Baby Blue', '#C7D7EF'), c('Forest', '#223E25'), c('Red', '#D0071E'),
        c('Maroon', '#721D37'), c('Orange', '#FF6F32'), c('Yellow', '#FFD667'), c('Pink', '#FDBFC7'),
        c('Team Purple', '#3A2466'), c('Tan', '#DDB792')] },
    { id: 'heavy', name: 'Heavyweight tee', blank: 'Comfort Colors 1717', shape: 'tee', cents: 2700,
      blurb: 'Thicker fabric with a boxier fit and a soft, washed look.',
      colors: [c('White', '#FFFFFF'), c('Ivory', '#FFF4D9'), c('Butter', '#FFE09E'), c('Blossom', '#FFD6E1'),
        c('Yam', '#DB642F'), c('Crimson', '#BB5151'), c('Red', '#BB1035'), c('Violet', '#9A8AD2'),
        c('Flo Blue', '#7888D2'), c('Blue Jean', '#707E8D'), c('True Navy', '#1E2C4A'), c('Moss', '#6B7053'),
        c('Pepper', '#514F4C'), c('Black', '#1B1B1C')] },
    { id: 'long', name: 'Long sleeve tee', blank: 'Gildan 2400', shape: 'long', cents: 3000,
      blurb: 'A sturdy cotton tee with full sleeves for cooler days.',
      colors: [c('White', '#FFFFFF'), c('Ash', '#E9E7E4'), c('Sport Grey', '#9B969C'), c('Black', '#1B1B1B'),
        c('Navy', '#152438'), c('Royal', '#1652AC'), c('Indigo Blue', '#4E6E93'), c('Light Blue', '#9DBFE2'),
        c('Forest Green', '#213B21'), c('Irish Green', '#00B860'), c('Military Green', '#504E3D'), c('Red', '#E41525')] }
  ];

  var SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'];
  var BIG_SIZE_CENTS = { '2XL': 200, '3XL': 400 };
  var BACK_PRINT_CENTS = 800;
  /* Shipping inside the United States: the first shirt, then each one after it. */
  var SHIP_FIRST_CENTS = 495, SHIP_EXTRA_CENTS = 220;
  /* Quantity breaks by total shirts in the order, biggest first. */
  var BREAKS = [
    { min: 50, pct: 20 }, { min: 24, pct: 15 }, { min: 12, pct: 10 }, { min: 6, pct: 5 }, { min: 1, pct: 0 }
  ];

  function style(id) {
    for (var i = 0; i < STYLES.length; i++) if (STYLES[i].id === id) return STYLES[i];
    return STYLES[0];
  }

  function same(a, b) { return String(a).toLowerCase() === String(b).toLowerCase(); }

  /* The name of a shirt color. Looks in that style's colors first, then in the others. */
  function colorName(hex, styleId) {
    var lists = [style(styleId).colors].concat(STYLES.map(function (st) { return st.colors; }));
    for (var l = 0; l < lists.length; l++)
      for (var i = 0; i < lists[l].length; i++) if (same(lists[l][i].hex, hex)) return lists[l][i].name;
    return 'Custom color';
  }

  function rgb(hex) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex));
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
  }

  /* The color this style comes in that is closest to the one asked for: the same color when the style
     has it, so switching from a navy classic tee to a long sleeve lands on that shirt's navy. */
  function nearestColor(styleId, hex) {
    var list = style(styleId).colors, want = rgb(hex), best = list[0], bestD = Infinity;
    for (var i = 0; i < list.length; i++) {
      if (same(list[i].hex, hex)) return list[i];
      var got = rgb(list[i].hex);
      var d = Math.pow(want[0] - got[0], 2) + Math.pow(want[1] - got[1], 2) + Math.pow(want[2] - got[2], 2);
      if (d < bestD) { bestD = d; best = list[i]; }
    }
    return best;
  }

  /* Shipping for a whole order, in cents. */
  function ship(qty) {
    qty = cleanQty(qty);
    return qty ? SHIP_FIRST_CENTS + (qty - 1) * SHIP_EXTRA_CENTS : 0;
  }

  function breakFor(qty) {
    for (var i = 0; i < BREAKS.length; i++) if (qty >= BREAKS[i].min) return BREAKS[i];
    return { min: 0, pct: 0 };
  }

  /* The next break up from this quantity, or null at the top one. */
  function nextBreak(qty) {
    var next = null;
    for (var i = 0; i < BREAKS.length; i++) if (BREAKS[i].min > qty) next = BREAKS[i];
    return next;
  }

  function cleanQty(n) {
    n = Math.floor(Number(n));
    return n > 0 && isFinite(n) ? Math.min(n, 999) : 0;
  }

  /* order: { style: 'classic', sizes: { M: 2, '2XL': 1 }, back: true }
     Returns whole cents everywhere, so nothing drifts by a fraction of a penny.
     total is the shirts after the discount; due adds shipping and is what the customer pays. */
  function calc(order) {
    var st = style(order && order.style);
    var sizes = (order && order.sizes) || {};
    var back = !!(order && order.back);
    var qty = 0, subtotal = 0, lines = [];
    for (var i = 0; i < SIZES.length; i++) {
      var size = SIZES[i], n = cleanQty(sizes[size]);
      if (!n) continue;
      var each = st.cents + (BIG_SIZE_CENTS[size] || 0) + (back ? BACK_PRINT_CENTS : 0);
      qty += n;
      subtotal += each * n;
      lines.push({ size: size, qty: n, each: each, cents: each * n });
    }
    var pct = breakFor(qty).pct;
    var discount = Math.round(subtotal * pct / 100);
    var total = subtotal - discount, shipping = ship(qty);
    return {
      style: st, back: back, qty: qty, lines: lines, subtotal: subtotal, pct: pct, discount: discount, total: total,
      shipping: shipping, due: total + shipping, perShirt: qty ? Math.round(total / qty) : 0, next: nextBreak(qty)
    };
  }

  /* Price of one plain-size shirt at a quantity break, front print only (for the price table). */
  function unitAt(styleId, qty) {
    return Math.round(style(styleId).cents * (100 - breakFor(qty).pct) / 100);
  }

  function money(cents) {
    var s = (Math.abs(cents) / 100).toFixed(2);
    if (s.slice(-3) === '.00') s = s.slice(0, -3);
    return (cents < 0 ? '-$' : '$') + s;
  }

  return {
    STYLES: STYLES, SIZES: SIZES, BREAKS: BREAKS,
    BIG_SIZE_CENTS: BIG_SIZE_CENTS, BACK_PRINT_CENTS: BACK_PRINT_CENTS,
    SHIP_FIRST_CENTS: SHIP_FIRST_CENTS, SHIP_EXTRA_CENTS: SHIP_EXTRA_CENTS,
    style: style, colorName: colorName, nearestColor: nearestColor, ship: ship,
    breakFor: breakFor, nextBreak: nextBreak, calc: calc, unitAt: unitAt, money: money
  };
});
