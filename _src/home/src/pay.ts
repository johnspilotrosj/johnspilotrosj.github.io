/**
 * Stripe Payment Links: the one place payments are switched on.
 *
 * Each link is made in the Stripe dashboard (Payment Links -> New) and pasted
 * below. /pay/ shows a button only for the links that are set; a blank one
 * shows no button.
 *
 * - A link that starts https://buy.stripe.com/test_ is a Stripe test link: the
 *   page says so and no real card is charged.
 * - `node --test scripts/pay.test.ts` refuses anything that is not a Stripe
 *   payment link (a dashboard address, a typo, a look-alike host).
 * - In Stripe, each link's "After payment" tab can send customers to
 *   https://spilo.xyz/pay/thanks/ instead of Stripe's confirmation page.
 * What is done and what is left on the Stripe side: outputs/spilo-web-design/STRIPE-SETUP.md.
 */
import type { Site } from './sites';

export const PAY_LINKS = {
  build: 'https://buy.stripe.com/6oU28jcLn8AWceXgNyco000',      // $950 one time
  monthly: 'https://buy.stripe.com/14A14f4eReZken5cxico001',    // $100 per month
  yearly: 'https://buy.stripe.com/4gM6ozaDf9F04Mv1SEco002',     // $1,000 per year
  mlsMonthly: 'https://buy.stripe.com/28EaEP26J8AWa6Papaco003', // $150 per month, with MLS search
  mlsYearly: 'https://buy.stripe.com/5kQ6oz8v7bN8dj17cYco004',  // $1,500 per year, with MLS search
  // Made 2026-12-25 for the Get Found and Website Plus packages (John: "update payment as well").
  foundSetup: 'https://buy.stripe.com/7sYeV58v78AW0wf54Qco005',   // Get Found: $250 setup, one time
  foundMonthly: 'https://buy.stripe.com/8x23cn26J5oK0wfcxico006', // Get Found: $50 per month
  plusMonthly: 'https://buy.stripe.com/9B600b4eR18u0wfbteco007',  // Website Plus: $200 per month
};

export type PayKey = keyof typeof PAY_LINKS;
export type LinkState = 'none' | 'live' | 'test' | 'invalid';

/* What a customer-facing Payment Link looks like (not a dashboard page, not a look-alike host). */
const STRIPE_LINK = /^https:\/\/(?:buy|donate|book)\.stripe\.com\/([A-Za-z0-9_]+)(?:\?[^#\s]*)?$/;

export function linkState(url: string): LinkState {
  const u = url.trim();
  if (!u) return 'none';
  const m = STRIPE_LINK.exec(u);
  if (!m) return 'invalid';
  return m[1].startsWith('test_') ? 'test' : 'live';
}

/**
 * The address a pay button opens. `business` (a site slug from the portal) is passed to
 * Stripe as client_reference_id, so each payment in the dashboard says who it was for.
 * Stripe accepts only letters, digits, dashes and underscores there, up to 200.
 */
export function payHref(url: string, business = ''): string {
  const u = url.trim();
  if (!u) return '';
  const ref = business.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 200);
  if (!ref) return u;
  return `${u}${u.includes('?') ? '&' : '?'}client_reference_id=${ref}`;
}

/** off = no working link yet; test = at least one Stripe test link; live = real payments. */
export function payMode(links: Record<string, string>): 'off' | 'test' | 'live' {
  const states = Object.values(links).map(linkState);
  if (states.includes('test')) return 'test';
  return states.includes('live') ? 'live' : 'off';
}

/** The business a visitor is paying for, from /pay/?business=<slug> (the portal's pay link). */
export function payingFor(search: string, sites: Site[]): Site | undefined {
  const slug = new URLSearchParams(search).get('business') ?? '';
  return slug ? sites.find((s) => s.slug === slug) : undefined;
}
