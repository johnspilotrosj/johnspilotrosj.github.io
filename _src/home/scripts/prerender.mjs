// Writes the front page's content into the built index.html, so it is in the HTML itself
// (search engines, link previews and visitors on slow connections see it before any script runs).
// Runs after `vite build` and `vite build --ssr` (see package.json "build").
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const here = import.meta.dirname;
const ssrDir = resolve(here, '../.ssr');
const out = resolve(here, '../../../index.html');
const EMPTY = '<div id="root"></div>';

const { renderHome } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const html = readFileSync(out, 'utf8');
if (!html.includes(EMPTY)) throw new Error(`prerender: ${EMPTY} not found in ${out}`);
const body = renderHome();
if (!body.includes('<h1')) throw new Error('prerender: rendered front page has no <h1>');
// Function replacement: the markup may contain "$" (prices), which a string replacement would read as a pattern.
writeFileSync(out, html.replace(EMPTY, () => `<div id="root">${body}</div>`));
rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: wrote ${body.length} characters of front page into index.html`);
