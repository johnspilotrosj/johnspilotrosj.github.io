/* Draws the t-shirt as an SVG string: any color, front or back, short or long sleeve.
   Used by the front page (hero, style cards) and by the design app (the shirt under the canvas and
   the downloadable mockup). Drawn from scratch for this site. */
(function (root) {
  'use strict';

  var VIEW = { w: 600, h: 640 };
  /* Where the print goes, in the drawing's own units. 190 x 253.33 is a 3:4 area (12 x 16 in). */
  var AREA = {
    front: { x: 205, y: 142, w: 190, h: 760 / 3 },
    back: { x: 205, y: 112, w: 190, h: 760 / 3 }
  };
  var INK = '#151412';
  var uid = 0;

  var OUTLINE = {
    tee: 'M236 52 L146 84 C110 106 68 150 40 190 L110 262 L168 206 C171 330 161 480 162 600 Q300 618 438 600 C439 480 429 330 432 206 L490 262 L560 190 C532 150 490 106 454 84 L364 52 Q300 34 236 52 Z',
    long: 'M236 52 L146 84 C108 112 70 250 44 470 L100 484 C118 384 142 284 168 216 C171 340 161 480 162 600 Q300 618 438 600 C439 480 429 340 432 216 C458 284 482 384 500 484 L556 470 C530 250 492 112 454 84 L364 52 Q300 34 236 52 Z'
  };
  var SEAMS = {
    tee: ['M146 84 Q178 142 168 206', 'M454 84 Q422 142 432 206'],
    long: ['M146 84 Q180 146 168 216', 'M454 84 Q420 146 432 216']
  };
  var STITCH = {
    tee: ['M52 182 L119 251', 'M548 182 L481 251', 'M164 586 Q300 604 436 586'],
    long: ['M47 452 L103 466', 'M553 452 L497 466', 'M164 586 Q300 604 436 586']
  };

  /* 0 (black) to 1 (white): how light a color looks. */
  function lum(hex) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
    if (isNaN(r + g + b)) return 1;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function isDark(hex) { return lum(hex) < 0.45; }

  /* opts: { shape: 'tee' | 'long', side: 'front' | 'back', color: '#hex', art: '<svg children>', label: 'text', standalone: bool } */
  function svg(opts) {
    opts = opts || {};
    var shape = opts.shape === 'long' ? 'long' : 'tee';
    var side = opts.side === 'back' ? 'back' : 'front';
    var color = opts.color || '#FFFFFF';
    var dark = isDark(color);
    var seam = dark ? 'rgba(255,255,255,.3)' : 'rgba(21,20,18,.3)';
    var id = 'mk' + (++uid);
    var out = [];
    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + VIEW.w + ' ' + VIEW.h + '"' +
      (opts.standalone ? ' width="' + VIEW.w + '" height="' + VIEW.h + '"' : ' class="shirt-svg"') +
      (opts.label ? ' role="img" aria-label="' + String(opts.label).replace(/"/g, '&quot;') + '"' : ' aria-hidden="true"') + '>');
    out.push('<defs><linearGradient id="' + id + '" x1="0" x2="1" y1="0" y2="0">' +
      '<stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".3" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>');
    out.push('<path d="' + OUTLINE[shape] + '" fill="' + color + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>');
    out.push('<path d="' + OUTLINE[shape] + '" fill="url(#' + id + ')"/>');
    for (var i = 0; i < SEAMS[shape].length; i++) out.push('<path d="' + SEAMS[shape][i] + '" fill="none" stroke="' + seam + '" stroke-width="2.5" stroke-linecap="round"/>');
    for (var j = 0; j < STITCH[shape].length; j++) out.push('<path d="' + STITCH[shape][j] + '" fill="none" stroke="' + seam + '" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>');
    if (side === 'front') {
      out.push('<path d="M246 51 Q300 38 354 51 Q300 108 246 51 Z" fill="' + color + '"/>');
      out.push('<path d="M246 51 Q300 38 354 51 Q300 108 246 51 Z" fill="#000" fill-opacity="' + (dark ? '.42' : '.24') + '"/>');
      out.push('<rect x="289" y="50" width="22" height="11" rx="2" fill="#fff" fill-opacity=".72"/>');
      out.push('<path d="M236 52 Q300 126 364 52 L354 50 Q300 108 246 50 Z" fill="' + color + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
      out.push('<path d="M236 52 Q300 126 364 52 L354 50 Q300 108 246 50 Z" fill="#000" fill-opacity=".08"/>');
    } else {
      out.push('<path d="M236 52 Q300 34 364 52 Q300 78 236 52 Z" fill="' + color + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
      out.push('<path d="M236 52 Q300 34 364 52 Q300 78 236 52 Z" fill="#000" fill-opacity=".08"/>');
    }
    if (opts.art) out.push(opts.art);
    out.push('</svg>');
    return out.join('');
  }

  root.MikesShirt = { VIEW: VIEW, AREA: AREA, INK: INK, svg: svg, lum: lum, isDark: isDark };
})(typeof self !== 'undefined' ? self : this);
