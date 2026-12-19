# spilo.xyz: John Spilotros, web design

React + TypeScript + Tailwind CSS (v4) + Motion, built with Vite into the site
root as four pages: `/` (front page), `/portal/` (client portal: every site, its
own light theme; `/work/` forwards here), `/pay/`
(Stripe payment links) and `/crm/` (owner only). The client mockups in their
own folders (`/mccall-accounting/` etc.) are plain HTML and are not touched by
this build.

The whole site stays private: robots.txt disallows everything and every page
has `noindex, nofollow`. It is shared by link only.

## Adding a site to the directory
1. Put the mockup in its own folder at the repo root.
2. Screenshot it (1440x900, headless Chrome with `--force-prefers-reduced-motion`),
   save a 1200px JPEG as `/assets/work/<slug>.jpg`.
3. Add one entry to `src/sites.ts` (`status: 'concept'` until it is live on the
   owner's domain, then `'live'` with `domain`). The front page and the portal
   both read that list; link a client straight to theirs with `/portal/#<slug>`.
4. Rebuild and push.

## Payments
`src/pay.ts` holds the three Stripe Payment Links ($950 build, $100/mo,
$1,000/yr). Empty links show no button. Paste the URLs and rebuild.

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
