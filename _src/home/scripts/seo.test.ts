import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { SITES } from '../src/sites.ts';

/* Search rule for spilo.xyz (John, 2026-12-19): ONLY the front page is listed on search
   engines. Client mockups, the portal, pay, owner and sign-in pages must never be. These
   tests read the built site (repo root), so run them after `npm run build`. */

const ROOT = resolve(import.meta.dirname, '../../..');
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');

function htmlFiles(dir = ROOT, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === '_src' || name === 'node_modules' || name.startsWith('.')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) htmlFiles(p, out);
    else if (name.endsWith('.html')) out.push(relative(ROOT, p));
  }
  return out;
}

const robotsMeta = (html: string) => /<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i.exec(html)?.[1] ?? '';

test('robots.txt lets crawlers in (so they can read the noindex tags) and names the sitemap', () => {
  const lines = read('robots.txt').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  assert.ok(!lines.some((l) => /^disallow:\s*\/$/i.test(l)), 'the whole site must not be blocked');
  assert.ok(lines.includes('Sitemap: https://spilo.xyz/sitemap.xml'));
  assert.ok(lines.includes('Disallow: /crm/data.json'));
});

test('the Search Console ownership file is still there', () => {
  assert.equal(read('google01ecbc101ceaae88.html').trim(), 'google-site-verification: google01ecbc101ceaae88.html');
});

test('the sitemap lists the front page and nothing else', () => {
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, ['https://spilo.xyz/']);
});

test('the front page is open to search engines and points at itself', () => {
  const html = read('index.html');
  assert.ok(!/<meta\s+name=["'](robots|googlebot)["'][^>]*(noindex|none)/i.test(html), 'front page must not carry a noindex tag');
  assert.equal(/<link rel="canonical" href="([^"]*)">/.exec(html)?.[1], 'https://spilo.xyz/');
  assert.equal((html.match(/<link rel="canonical"/g) ?? []).length, 1);
  assert.match(html, /<title>[^<]*small businesses[^<]*<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{70,}">/);
  // John, 2026-12-19: he no longer serves only Idaho, so the title, description, link preview and
  // business markup say "small businesses" and name no state or county as the service area.
  assert.ok(!/Idaho|Valley County|areaServed/.test(html.slice(0, html.indexOf('<body'))), 'no state or county as the service area');
});

test('every other page stays out of search engines', () => {
  // google<token>.html is Google Search Console's ownership file (one line of text, not a page); it must stay.
  const others = htmlFiles().filter((f) => f !== 'index.html' && !/^google[0-9a-f]+\.html$/.test(f));
  assert.ok(others.length >= 25, `expected the mockups to be found, got ${others.length} pages`);
  for (const f of others) assert.match(robotsMeta(read(f)), /noindex/i, `${f} must say noindex`);
});

test('the front page content is in the HTML itself, not only drawn by script', () => {
  const html = read('index.html');
  const root = html.slice(html.indexOf('<div id="root">'));
  assert.match(root, /<h1[^>]*>Hi, I&#x27;m John\. <span[^>]*>I build websites for small businesses\.<\/span><\/h1>/);
  for (const text of ['free mockup', 'small businesses', 'Paid so far', 'Simple prices', '$950', 'See your site before you pay', 'Want to see yours?']) {
    assert.ok(root.includes(text), `missing in HTML: ${text}`);
  }
  assert.match(root, /<a[^>]+href="\/portal\/"/);
  assert.match(root, /<a[^>]+href="\/about\/"/);
  assert.match(root, /<form[^>]+action="https:\/\/formspree\.io\/f\/mvzjjkjb"/);
});

test('the questions and their answers are in the HTML, each question as a heading', () => {
  const html = read('index.html');
  const root = html.slice(html.indexOf('<div id="root">'));
  const questions = [...root.matchAll(/<h3[^>]*>([^<]+\?)<\/h3>/g)].map((m) => m[1]);
  assert.equal(questions.length, 9, `expected 9 questions, got ${questions.length}`);
  for (const text of ['Do I pay anything up front?', 'Who owns the website and the domain?', 'registered in your name, not mine', 'Will my site show up on Google?']) {
    assert.ok(root.includes(text), `missing in HTML: ${text}`);
  }
  // No ranking promises on the page.
  assert.ok(root.includes('I don&#x27;t promise a ranking'));
});

test('the process is in the HTML in the order it happens, and readable without script', () => {
  const html = read('index.html');
  const root = html.slice(html.indexOf('<div id="root">'));
  const steps = ['I build you a free mockup', 'You tell me what to change', 'You approve, then you pay', 'It goes live on your domain'];
  const at = steps.map((s) => root.indexOf(s));
  assert.ok(at.every((i) => i > 0), 'a step is missing from the HTML');
  assert.deepEqual(at, [...at].sort((a, b) => a - b));
  // the steps start hidden and play on scroll; with script off, this rule shows them and fills the line
  const noscript = html.match(/<noscript>[\s\S]*?<\/noscript>/)?.[0] ?? '';
  assert.match(noscript, /opacity:1!important/);
  assert.match(noscript, /\.tl-fill\{transform:none!important\}/);
});

test('business markup parses and matches what the page says', () => {
  const html = read('index.html');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1);
  const graph = JSON.parse(blocks[0][1])['@graph'] as Array<Record<string, unknown>>;
  const business = graph.find((n) => n['@type'] === 'ProfessionalService')!;
  assert.equal(business.url, 'https://spilo.xyz/');
  assert.equal((business.founder as { name: string }).name, 'John Spilotros');
  const text = JSON.stringify(graph);
  assert.ok(!/Boise|Treasure Valley/i.test(text), 'no Boise or Treasure Valley');
  // John, 2026-12-20: "add the voice phone number" (Google Voice). Phone and email are in the markup now.
  assert.equal(business.telephone, '+1-208-329-6798');
  assert.equal(business.email, 'john@spilo.xyz');
  const prices = (business.makesOffer as Array<{ price: string }>).map((o) => o.price);
  assert.deepEqual(prices, ['950', '100']);
  assert.ok(html.includes('$950') && html.includes('$100'));
});

test('the front page shows none of the client sites; they are in the portal only', () => {
  // John, 2026-12-19: "remove the sites that we've made from the front page".
  const html = read('index.html');
  for (const s of SITES) {
    assert.ok(!html.includes(s.href), `front page links to ${s.href}`);
    assert.ok(!html.includes(s.shot), `front page shows ${s.shot}`);
    assert.ok(!html.includes(s.name.replace('&', '&amp;')), `front page names ${s.name}`);
  }
});
