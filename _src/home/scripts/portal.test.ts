import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchSites, slugFromHash, statusLine } from '../src/portal.ts';
import { SITES, type Site } from '../src/sites.ts';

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
