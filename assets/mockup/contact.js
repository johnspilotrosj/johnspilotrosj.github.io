/* Shared by the concept sites on spilo.xyz (wilburn-custom-shop, triangle-tavern, dirty-shame,
   faithroyrealty, mccall-accounting, spread-the-buzz, mikes-tees). A business that gets a mockup by email should be able to see who
   made it and reach him from the page. Adds (1) a "Call John" link to the existing floating concept
   pill and (2) a short strip after the page footer. Does nothing inside the client portal's preview
   frame. Not part of the live sites: those are built from outputs/<client>-mockup, never from here.
   Added 2026-12-20 on John's say-so (phone: his Google Voice number). */
(function () {
  if (window.top !== window.self) return;
  /* Visit counter: lets John see when the business a concept was made for opens it (Privacy page says so). */
  var gc = document.createElement('script');
  gc.async = true;
  gc.src = '//gc.zgo.at/count.js';
  gc.setAttribute('data-goatcounter', 'https://johnspilo.goatcounter.com/count');
  document.head.appendChild(gc);
  var NAMES = {
    'wilburn-custom-shop': 'Wilburn Custom Shop',
    'triangle-tavern': 'Triangle Tavern',
    'dirty-shame': 'The Dirty Shame Saloon',
    'faithroyrealty': 'Faith Roy',
    'mccall-accounting': 'McCall Accounting & Tax',
    'spread-the-buzz': 'Spread the Buzz',
    'mikes-tees': "Mike's Print on Demand T-Shirts"
  };
  var slug = location.pathname.split('/').filter(Boolean)[0] || '';
  var name = NAMES[slug];
  if (!name) return;
  var PHONE = '(208) 329-6798', TEL = '+12083296798', EMAIL = 'john@spilo.xyz';

  var tag = document.querySelector('[data-concept]');
  if (tag && !tag.querySelector('.ct-call')) {
    var call = document.createElement('a');
    call.className = 'ct-call';
    call.href = 'tel:' + TEL;
    call.textContent = 'Call John';
    call.style.cssText = 'color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;flex:none';
    var close = tag.querySelector('[data-concept-close]');
    tag.insertBefore(call, close);
  }

  var style = document.createElement('style');
  style.textContent =
    '.spilo-maker{background:#1f3d2b;color:#e8dcc4;padding:22px 18px 84px;font:15px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center}' +
    '.spilo-maker p{margin:0 auto;max-width:44rem}' +
    '.spilo-maker p+p{margin-top:6px}' +
    '.spilo-maker a{color:#c4b0ff;font-weight:650;text-underline-offset:3px;white-space:nowrap}' +
    '.spilo-maker .sm-go{display:inline-block;margin-top:12px;padding:10px 18px;border-radius:999px;background:#8558ec;color:#fff;text-decoration:none}';
  document.head.appendChild(style);

  var bar = document.createElement('aside');
  bar.className = 'spilo-maker';
  bar.setAttribute('aria-label', 'About this concept site');
  var to = '/?business=' + encodeURIComponent(name) + '&from=' + encodeURIComponent(slug) + '#contact';
  bar.innerHTML =
    '<p><strong>A free concept made for ' + name.replace(/&/g, '&amp;') + ' by John Spilotros.</strong> It is not the live website.</p>' +
    '<p>Questions or changes? <a href="tel:' + TEL + '">Call or text ' + PHONE + '</a> &middot; <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></p>' +
    '<a class="sm-go" href="' + to + '">I want this site</a>';
  document.body.appendChild(bar);
})();
