/* Mike's Print on Demand T-Shirts: shirt styles, colors and prices.
   One list for the whole site, so the price table on the front page and the live price in the
   design app can never disagree. Every number here is a SAMPLE for Mike to replace with his own. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MikesCatalog = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STYLES = [
    { id: 'classic', name: 'Classic tee', shape: 'tee', cents: 2200, blurb: 'The everyday shirt. Soft, light and easy to wear.' },
    { id: 'heavy', name: 'Heavyweight tee', shape: 'tee', cents: 2700, blurb: 'Thicker fabric with a boxier fit that holds its shape.' },
    { id: 'long', name: 'Long sleeve tee', shape: 'long', cents: 3000, blurb: 'The classic tee with full sleeves for cooler days.' }
  ];

  var COLORS = [
    { name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#1B1B1B' }, { name: 'Heather gray', hex: '#B9BABD' },
    { name: 'Navy', hex: '#1F2A44' }, { name: 'Royal blue', hex: '#2447B8' }, { name: 'Sky blue', hex: '#9CC9E8' },
    { name: 'Forest green', hex: '#1F4D36' }, { name: 'Red', hex: '#C8202F' }, { name: 'Maroon', hex: '#6E1F2B' },
    { name: 'Orange', hex: '#F26B21' }, { name: 'Sun yellow', hex: '#F2C230' }, { name: 'Pink', hex: '#F2A7BE' },
    { name: 'Purple', hex: '#5B3A8C' }, { name: 'Sand', hex: '#D9C9A8' }
  ];

  var SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'];
  var BIG_SIZE_CENTS = { '2XL': 200, '3XL': 200 };
  var BACK_PRINT_CENTS = 600;
  /* Quantity breaks by total shirts in the order, biggest first. */
  var BREAKS = [
    { min: 50, pct: 25 }, { min: 24, pct: 20 }, { min: 12, pct: 15 }, { min: 6, pct: 10 }, { min: 1, pct: 0 }
  ];

  function style(id) {
    for (var i = 0; i < STYLES.length; i++) if (STYLES[i].id === id) return STYLES[i];
    return STYLES[0];
  }

  function colorName(hex) {
    for (var i = 0; i < COLORS.length; i++) if (COLORS[i].hex.toLowerCase() === String(hex).toLowerCase()) return COLORS[i].name;
    return 'Custom color';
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
     Returns whole cents everywhere, so nothing drifts by a fraction of a penny. */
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
    var total = subtotal - discount;
    return {
      style: st, back: back, qty: qty, lines: lines, subtotal: subtotal, pct: pct, discount: discount, total: total,
      perShirt: qty ? Math.round(total / qty) : 0, next: nextBreak(qty)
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
    STYLES: STYLES, COLORS: COLORS, SIZES: SIZES, BREAKS: BREAKS,
    BIG_SIZE_CENTS: BIG_SIZE_CENTS, BACK_PRINT_CENTS: BACK_PRINT_CENTS,
    style: style, colorName: colorName, breakFor: breakFor, nextBreak: nextBreak, calc: calc, unitAt: unitAt, money: money
  };
});
