import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

/* Print on Demand T-Shirts (/print-tees/): the price list is one file shared by the front page
   and the design app. These tests keep the sums right and the printed price table in step with it. */

const ROOT = resolve(import.meta.dirname, '../../..');
const SITE = resolve(ROOT, 'print-tees');
const cat = createRequire(import.meta.url)(resolve(SITE, 'assets/catalog.js'));

test('one plain shirt costs the style price, with nothing off', () => {
  const r = cat.calc({ style: 'classic', sizes: { M: 1 } });
  assert.equal(r.qty, 1);
  assert.equal(r.total, 2200);
  assert.equal(r.pct, 0);
  assert.deepEqual(r.next, { min: 6, pct: 5 });
});

test('quantity breaks count every shirt in the order, whatever the size', () => {
  assert.equal(cat.calc({ style: 'classic', sizes: { S: 2, M: 3 } }).pct, 0);
  assert.equal(cat.calc({ style: 'classic', sizes: { S: 3, M: 3 } }).pct, 5);
  assert.equal(cat.calc({ style: 'classic', sizes: { M: 12 } }).total, 23760); // 12 x $22 less 10%
  assert.equal(cat.calc({ style: 'classic', sizes: { L: 24 } }).pct, 15);
  const top = cat.calc({ style: 'classic', sizes: { L: 50 } });
  assert.equal(top.pct, 20);
  assert.equal(top.next, null);
});

test('a back print and the two biggest sizes add their own amounts per shirt', () => {
  const r = cat.calc({ style: 'long', sizes: { M: 1, '2XL': 5, '3XL': 1 }, back: true });
  assert.deepEqual(r.lines.map((l: { each: number }) => l.each), [3800, 4000, 4200]);
  assert.equal(r.subtotal, 28000);
  assert.equal(r.discount, 1400);
  assert.equal(r.total, 26600);
});

test('shipping is one price for the first shirt and a smaller one for each shirt after it', () => {
  assert.equal(cat.ship(0), 0);
  assert.equal(cat.ship(1), 495);
  assert.equal(cat.ship(3), 935);
  const r = cat.calc({ style: 'classic', sizes: { M: 2 } });
  assert.equal(r.shipping, 715);
  assert.equal(r.due, r.total + r.shipping);
  assert.equal(cat.calc({ style: 'classic', sizes: {} }).due, 0);
});

test('every style has its own colors, and a color it lacks becomes the closest one it has', () => {
  for (const st of cat.STYLES) {
    assert.ok(st.blank && st.colors.length >= 8, `${st.name} needs a shirt model and colors`);
    const hexes = st.colors.map((c: { hex: string }) => c.hex.toLowerCase());
    assert.equal(new Set(hexes).size, hexes.length, `${st.name} repeats a color`);
    for (const c of st.colors) {
      assert.match(c.hex, /^#[0-9A-F]{6}$/i);
      assert.equal(cat.nearestColor(st.id, c.hex), c);
      assert.equal(cat.colorName(c.hex, st.id), c.name);
    }
  }
  assert.equal(cat.nearestColor('long', '#212642').name, 'Navy'); // the classic tee's navy
  assert.equal(cat.nearestColor('heavy', '#FDBFC7').name, 'Blossom'); // the classic tee's pink
  assert.equal(cat.nearestColor('classic', 'not a color').name, 'White');
});

test('odd input never produces a price', () => {
  assert.equal(cat.calc({ style: 'classic', sizes: { M: -3, L: 'x', XL: 1.9 } }).qty, 1);
  assert.equal(cat.calc({ style: 'nope', sizes: {} }).total, 0);
  assert.equal(cat.calc(undefined).qty, 0);
  for (const n of [1, 5, 6, 11, 12, 23, 24, 49, 50, 137]) {
    const r = cat.calc({ style: 'heavy', sizes: { S: n, '3XL': 1 }, back: true });
    assert.ok(Number.isInteger(r.total) && r.total > 0, `whole cents for ${n}`);
    assert.equal(r.total, r.subtotal - r.discount);
    assert.equal(r.due, r.total + cat.ship(n + 1));
  }
});

test('money is written the way the pages show it', () => {
  assert.equal(cat.money(2200), '$22');
  assert.equal(cat.money(1980), '$19.80');
  assert.equal(cat.money(-2260), '-$22.60');
});

test('the price table in the page matches the catalog', () => {
  const html = readFileSync(resolve(SITE, 'index.html'), 'utf8');
  for (const st of cat.STYLES) {
    const cells = [1, 6, 12, 24, 50].map((q) => `<td>${cat.money(cat.unitAt(st.id, q))}</td>`).join('');
    assert.ok(html.includes(`<tr><th scope="row">${st.name}</th>${cells}</tr>`), `${st.name} row is out of date`);
    assert.ok(html.includes(`<b data-from="${st.id}">${cat.money(st.cents)}</b>`), `${st.name} card price is out of date`);
  }
  assert.ok(html.includes(`<b data-back>${cat.money(cat.BACK_PRINT_CENTS)}</b>`));
  assert.ok(html.includes(`<b data-big>${cat.money(cat.BIG_SIZE_CENTS['2XL'])}</b>`));
  assert.ok(html.includes(`<b data-big3>${cat.money(cat.BIG_SIZE_CENTS['3XL'])}</b>`));
  assert.ok(html.includes(`<b data-ship-first>${cat.money(cat.SHIP_FIRST_CENTS)}</b>`));
  assert.ok(html.includes(`<b data-ship-extra>${cat.money(cat.SHIP_EXTRA_CENTS)}</b>`));
  for (const st of cat.STYLES) {
    assert.ok(html.includes(`<span data-blank>${st.blank}</span> &middot; <span data-count>${st.colors.length} colors</span>`), `${st.name} card is out of date`);
    assert.ok(html.includes(`<p>${st.blurb}</p>`), `${st.name} description is out of date`);
  }
  const twelve = cat.calc({ style: 'classic', sizes: { M: 12 } });
  assert.ok(html.includes(`<b data-app-price>${cat.money(twelve.total)}</b><em data-app-off>${twelve.pct}% off</em>`));
});

test('the design app has everything it loads, and says the order form is a demo', () => {
  const html = readFileSync(resolve(SITE, 'design/index.html'), 'utf8');
  for (const src of [...html.matchAll(/(?:src|href)="\.\.\/(assets\/[^"?]+)/g)].map((m) => m[1])) {
    assert.ok(existsSync(resolve(SITE, src)), `${src} is missing`);
  }
  assert.ok(html.includes('nothing is sent and nothing is charged'));
  assert.ok(!/<form[^>]+action=/.test(html), 'the demo order form must not post anywhere');
});
