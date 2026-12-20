# spilo.xyz: John Spilotros, web design

React + TypeScript + Tailwind CSS (v4) + Motion, built with Vite into the site
root as five pages: `/` (front page), `/about/` (about John, laid out like
spilotrosrealty.com/about/; the photo is `assets/about/john.jpg`), `/portal/`
(client portal: every site, its own light theme; `/work/` forwards here), `/pay/`
(Stripe payment links) and `/crm/` (owner only). The client mockups in their
own folders (`/mccall-accounting/` etc.) are plain HTML and are not touched by
this build.

## Search engines
Since 2026-12-19 the front page (`/`) is the one page search engines may list:
it has a canonical link, business markup (JSON-LD) and is the only address in
`/sitemap.xml`. Every other page (client mockups, portal, pay, owner, sign-in)
keeps `noindex, nofollow`, so a mockup never shows up in a search under a real
business's name. robots.txt does not block those pages on purpose: a crawler
has to read a page to see its noindex tag. `node --test scripts/seo.test.ts`
(run after a build) fails if the front page loses any of this or if any other
page, including a new mockup, is missing its noindex tag.

`/google01ecbc101ceaae88.html` proves ownership of spilo.xyz to Google Search
Console (property `https://spilo.xyz/`); removing it drops the verification.

`npm run build` also writes the front page's content into `index.html`
(`scripts/prerender.mjs`), so it is readable without running script; the
browser then takes over that markup (`src/mount.tsx`). Anything the front page
draws must therefore render the same at build time and in the browser: read
`location`, the date and the like in an effect, not during render.

## Adding a site to the directory
1. Put the mockup in its own folder at the repo root.
2. Screenshot it (1440x900, headless Chrome with `--force-prefers-reduced-motion`),
   save a 1200px JPEG as `/assets/work/<slug>.jpg`.
3. Add one entry to `src/sites.ts` (`status: 'concept'` until it is live on the
   owner's domain, then `'live'` with `domain`). The front page and the portal
   both read that list; link a client straight to theirs with `/portal/#<slug>`.
4. Rebuild and push.

## Payments
The site is static, so payments are Stripe Payment Links pasted into
`PAY_LINKS` in `src/pay.ts`: $950 build, $100/mo, $1,000/yr, and the plan with
MLS search at $150/mo or $1,500/yr (its own row under the three cards). All
five are live since 2026-12-19. Nothing else has to change:

- `/pay/` shows a button only for a link that is set. Blank links show the
  "I'll email you a payment link" wording instead.
- A link that starts `https://buy.stripe.com/test_` is a Stripe test link. The
  page then shows a "Test mode" notice, so test links can go live safely.
- `/pay/?business=<slug>` (the portal links here this way) shows "Paying for
  <business>" and adds `client_reference_id=<slug>` to each button. Stripe
  attaches it to the payment's Checkout Session (it arrives in the
  `checkout.session.completed` event); Stripe's docs don't say it is shown on
  the dashboard, so each link also gets a "Business name" custom field, which
  is shown on the payment page.
- In Stripe, each link's "After payment" tab sends customers to
  `https://spilo.xyz/pay/thanks/` instead of a confirmation page. That page
  can be opened by anyone, so it never says a payment was verified.
- Receipts are off by default in Stripe (Settings > Business > Customer
  emails > Successful payments), so the pages don't promise one.
- `node --test scripts/pay.test.ts` fails if a pasted link is not a Stripe
  payment link (a dashboard address, a typo, a look-alike host).

After pasting: run the tests, rebuild, commit, push.

## Owner CRM
`/crm/` fetches `/crm/data.json`, which is the CRM export sealed with John's
passphrase (AES-256-GCM, PBKDF2-SHA256 600k; `src/sealed.ts`, tested by
`node --test scripts/sealed.test.ts`). Only ciphertext is ever committed.
Update it with `outputs/spilo-web-design/publish-crm.sh` (reads the passphrase
from the Mac Keychain item `spilo-owner`).

## Rebuild
Node isn't on PATH: `export PATH=~/.local/housetour-tools/node-v24.22.2-darwin-arm64/bin:$PATH`

    cd _src/home
    npm ci
    rm -rf ../../assets/home && npm run build
