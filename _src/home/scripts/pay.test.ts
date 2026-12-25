import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAY_LINKS, linkState, payHref, payingFor, payMode } from '../src/pay.ts';
import { SITES } from '../src/sites.ts';

const LIVE = 'https://buy.stripe.com/aEU14n5ZL0aB1cs9AA';
const TEST = 'https://buy.stripe.com/test_8wM5kC1xT0aB1cs000';

test('a link is none, live, test or invalid', () => {
  assert.equal(linkState(''), 'none');
  assert.equal(linkState('   '), 'none');
  assert.equal(linkState(LIVE), 'live');
  assert.equal(linkState(`  ${LIVE}  `), 'live');
  assert.equal(linkState(TEST), 'test');
  assert.equal(linkState('http://buy.stripe.com/aEU14n'), 'invalid');       // not https
  assert.equal(linkState('https://example.com/buy.stripe.com/x'), 'invalid'); // not Stripe
  assert.equal(linkState('https://buy.stripe.com.evil.io/aEU14n'), 'invalid');
  assert.equal(linkState('https://dashboard.stripe.com/payment-links/plink_1'), 'invalid'); // dashboard page, not the link customers open
  assert.equal(linkState('buy.stripe.com/aEU14n'), 'invalid');
});

test('the pay button tells Stripe which business is paying', () => {
  assert.equal(payHref(LIVE, 'triangle-tavern'), `${LIVE}?client_reference_id=triangle-tavern`);
  assert.equal(payHref(`${LIVE}?locale=en`, 'dirty-shame'), `${LIVE}?locale=en&client_reference_id=dirty-shame`);
  assert.equal(payHref(LIVE, ''), LIVE);
  assert.equal(payHref(LIVE), LIVE);
  // Stripe only accepts letters, digits, dashes and underscores here; anything else is dropped.
  assert.equal(payHref(LIVE, 'mccall accounting & tax!'), `${LIVE}?client_reference_id=mccallaccountingtax`);
  assert.equal(payHref(LIVE, '!!!'), LIVE);
  assert.equal(payHref(LIVE, 'x'.repeat(300)), `${LIVE}?client_reference_id=${'x'.repeat(200)}`);
  assert.equal(payHref('', 'triangle-tavern'), '');
});

test('the page knows whether it is off, in test mode or live', () => {
  assert.equal(payMode({ build: '', monthly: '', yearly: '' }), 'off');
  assert.equal(payMode({ build: LIVE, monthly: '', yearly: '' }), 'live');
  assert.equal(payMode({ build: LIVE, monthly: TEST, yearly: '' }), 'test'); // one test link is enough to warn
  assert.equal(payMode({ build: 'nope', monthly: '', yearly: '' }), 'off');
});

test('the links in src/pay.ts are blank or real Stripe links', () => {
  for (const [name, url] of Object.entries(PAY_LINKS)) {
    assert.notEqual(linkState(url), 'invalid', `PAY_LINKS.${name} is not a Stripe payment link: ${url}`);
  }
});

test('all eight plans keep their link (build, monthly, yearly, both MLS plans, Get Found setup + monthly, Website Plus monthly)', () => {
  assert.deepEqual(Object.keys(PAY_LINKS).sort(), ['build', 'foundMonthly', 'foundSetup', 'mlsMonthly', 'mlsYearly', 'monthly', 'plusMonthly', 'yearly']);
});

test('every plan has its own live link (no link is reused for two prices, none is blank)', () => {
  const urls = Object.values(PAY_LINKS);
  assert.equal(new Set(urls).size, urls.length);
  for (const [name, url] of Object.entries(PAY_LINKS)) assert.equal(linkState(url), 'live', `PAY_LINKS.${name}`);
});

test('/pay/?business=<slug> (the portal link) names the business; anything else is ignored', () => {
  assert.equal(payingFor('?business=triangle-tavern', SITES)?.name, 'Triangle Tavern');
  assert.equal(payingFor('?x=1&business=dirty-shame', SITES)?.slug, 'dirty-shame');
  assert.equal(payingFor('?business=not-a-site', SITES), undefined);
  assert.equal(payingFor('?business=', SITES), undefined);
  assert.equal(payingFor('', SITES), undefined);
});
