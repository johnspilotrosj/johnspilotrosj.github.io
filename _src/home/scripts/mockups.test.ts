import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { SITES } from '../src/sites.ts';

/* Every page of every concept site on spilo.xyz loads the shared contact script, so a business that
   opens its mockup from an email can see who made it and reach him (added 2026-12-20). */

const ROOT = resolve(import.meta.dirname, '../../..');

function pages(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) pages(p, out);
    else if (name === 'index.html') out.push(relative(ROOT, p));
  }
  return out;
}

test('every concept page loads the contact script', () => {
  for (const s of SITES) {
    const found = pages(join(ROOT, s.slug));
    assert.ok(found.length >= 1, `${s.slug} has no pages`);
    for (const f of found) assert.ok(readFileSync(join(ROOT, f), 'utf8').includes('/assets/mockup/contact.js'), `${f} is missing the contact script`);
  }
});

test('the contact script names every concept site and carries the real contact details', () => {
  const js = readFileSync(join(ROOT, 'assets/mockup/contact.js'), 'utf8');
  for (const s of SITES) assert.ok(js.includes(`'${s.slug}'`), `no entry for ${s.slug}`);
  assert.ok(js.includes('+12083296798') && js.includes('john@spilo.xyz'));
});

test('privacy and terms exist, are kept out of search, and are linked from the footer', () => {
  for (const p of ['privacy', 'terms']) {
    const html = readFileSync(join(ROOT, p, 'index.html'), 'utf8');
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  }
  const home = readFileSync(join(ROOT, 'index.html'), 'utf8');
  assert.ok(home.includes('href="/privacy/"') && home.includes('href="/terms/"'));
});

test('the visit counter is on every public page and never on the owner CRM', () => {
  const pages = ['index.html', 'about/index.html', 'pay/index.html', 'pay/thanks/index.html', 'portal/index.html', 'privacy/index.html', 'terms/index.html'];
  for (const f of pages) assert.ok(readFileSync(join(ROOT, f), 'utf8').includes('johnspilo.goatcounter.com/count'), `${f} has no counter`);
  assert.ok(!readFileSync(join(ROOT, 'crm/index.html'), 'utf8').includes('goatcounter'), 'the CRM must not load the counter');
  assert.ok(readFileSync(join(ROOT, 'assets/mockup/contact.js'), 'utf8').includes('johnspilo.goatcounter.com/count'));
  assert.match(readFileSync(join(ROOT, 'privacy/index.html'), 'utf8'), /noindex/);
});
