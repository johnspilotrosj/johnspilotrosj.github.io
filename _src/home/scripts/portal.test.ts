import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { matchSites, pageUrl, placeOf, sitePages, slugFromHash, statusLine } from '../src/portal.ts';
import { SITES, type Site } from '../src/sites.ts';

const ROOT = resolve(import.meta.dirname, '../../..'); // the built site (repo root)

test('search matches town, name and kind, ignoring case and spaces', () => {
  assert.deepEqual(matchSites(SITES, 'grange').map((s) => s.slug), ['triangle-tavern']);
  assert.deepEqual(matchSites(SITES, '  SALOON ').map((s) => s.slug), ['dirty-shame']);
  assert.deepEqual(matchSites(SITES, 'music').map((s) => s.slug), ['wilburn-custom-shop']);
  assert.equal(matchSites(SITES, '').length, SITES.length);
  assert.equal(matchSites(SITES, 'zzz').length, 0);
});

test('hash picks a known business, anything else picks the first', () => {
  assert.equal(slugFromHash('#dirty-shame', SITES), 'dirty-shame');
  assert.equal(slugFromHash('dirty-shame', SITES), 'dirty-shame');
  assert.equal(slugFromHash('#nope', SITES), SITES[0].slug);
  assert.equal(slugFromHash('', SITES), SITES[0].slug);
});

test('status line adds detail without repeating the Concept/Live chip', () => {
  const c: Site = { ...SITES[0], status: 'concept' };
  assert.equal(statusLine(c), 'Ready for your review');
  assert.equal(statusLine({ ...c, status: 'live', domain: 'thet.com' }), 'On thet.com');
  assert.equal(statusLine({ ...c, status: 'live' }), 'On your own domain');
});

test('each business lists Home first, then its own pages', () => {
  const ds = SITES.find((s) => s.slug === 'dirty-shame')!;
  assert.deepEqual(sitePages(ds).map((p) => p.label), ['Home', 'Menu', 'Live Music', 'Visit']);
  assert.equal(pageUrl(ds, sitePages(ds)[0]), '/dirty-shame/');
  assert.equal(pageUrl(ds, sitePages(ds)[1]), '/dirty-shame/menu/');
  const fr = SITES.find((s) => s.slug === 'faithroyrealty')!;
  assert.equal(pageUrl(fr, sitePages(fr).find((p) => p.label === 'Home value')!), '/faithroyrealty/#home-value');
  assert.deepEqual(sitePages({ ...ds, pages: undefined }).map((p) => p.label), ['Home']);
});

test('every listed page exists on the site (and every #section is on its page)', () => {
  for (const s of SITES) {
    for (const p of sitePages(s)) {
      const [path, hash] = pageUrl(s, p).split('#');
      const file = resolve(ROOT, `.${path}index.html`);
      assert.ok(existsSync(file), `${s.slug}: ${p.label} -> ${path} is missing`);
      if (hash) assert.ok(readFileSync(file, 'utf8').includes(`id="${hash}"`), `${s.slug}: no #${hash} on the page`);
    }
  }
});

test('the place line says Idaho unless the site names another state or none', () => {
  const tt = SITES.find((s) => s.slug === 'triangle-tavern')!;
  assert.equal(placeOf(tt), 'Grangeville, Idaho');
  assert.equal(placeOf({ ...tt, town: 'Dillon', state: 'Montana' }), 'Dillon, Montana');
  assert.equal(placeOf({ ...tt, town: 'Online shop', state: '' }), 'Online shop');
});
