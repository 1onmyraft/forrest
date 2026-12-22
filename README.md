# HMD Performance redesign

A complete redesign of hmdperformance.com: home, shop and size comparison, both product pages, a page to hear nine real trucks, install guide, about, contact, FAQ, 404, sitemap and structured data. The signature feature is the valve switch. Flip it in the header or the hero and the valve opens on HMD's own product photo, the exhaust reroutes, and the whole site goes from quiet (grey) to loud (black), with the real sound of the valve moving.

It's a static site with nothing to keep running. "Pre-order now" shows the order and the store's terms checkbox, then opens HMD's existing Shopify checkout with the item and quantity filled in, so Shopify keeps handling payment, tax, order emails, policies and fulfillment.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
npm run check      # type check
npm test           # checkout link tests
npm run preview -- --port 4330 --host 127.0.0.1   # serve the build, then in another terminal:
npm run test:e2e   # browser walk-through (blocks every external request)
```

## Preview

Every push to `main` publishes the site to https://1onmyraft.github.io/forrest/ (`.github/workflows/preview.yml`). The preview builds with `SITE_BASE=/forrest` so links work under that folder, and `PUBLIC_PREVIEW=1` so search engines skip it. GitHub Pages ignores `public/_headers`, so the security headers only apply once it's hosted on Cloudflare Pages or Netlify.

## Going live, in order

1. **Confirm the facts.** Everything is copied from hmdperformance.com on December 21, 2026. Check these with HMD:
   - that "30" × 14"" means length × height (the size drawings assume it);
   - the trucks in `src/data/trucks.ts`: names, engines, sizes, and that customers are fine with their trucks being shown;
   - that it's OK to quote the four Instagram comments in `src/data/content.ts`.
2. **Turn off the concept note in the footer.** In `src/site.config.ts` set `prototype: false`.
3. **Pick a launch route.**
   - **Preview first (easiest).** Host this at a subdomain such as `new.hmdperformance.com` and leave Shopify where it is. Checkout already points at `www.hmdperformance.com`.
   - **Replace the storefront.** Point `www.hmdperformance.com` at this site. In Shopify, set a subdomain such as `shop.hmdperformance.com` as the store's primary domain, then in `src/site.config.ts` set `checkout.storeDomain`, `policyBase` and `newsletterAction` to it, and update `form-action` in `public/_headers`. Product and page URLs are already identical to the current store, so nothing else needs redirecting; add `/cart` and `/policies/*` redirects to the shop subdomain in `public/_redirects`.
   - **Port to a Shopify theme.** The layout, CSS and scripts move into Liquid sections. It's the most work, but everything stays in one Shopify admin.
4. **Host it.** Push this folder to GitHub and connect it on Netlify or Cloudflare Pages (build `npm run build`, output `dist`). `public/_headers` sets the security headers on both.
5. **Prices.** When a price changes in Shopify, change it in `src/data/catalog.ts` too. Every page and the search data read from that one file, and Shopify always charges its own price at checkout.
6. **Reviews.** Install Judge.me or Yotpo in Shopify. Once there are real reviews, show the average and count. Remove the hard-coded "4.9/5.0" from the current theme now; it has no source.
7. **Warranty.** If HMD offers one, add a "Warranty" row to the buy box facts in `src/pages/products/[handle].astro` and an FAQ entry.
8. **Sound.** The clips are phone videos, and phones even out loudness. One controlled recording per size (same truck, same mic spot, closed then open, with a phone dB reading) would be the strongest proof in the category; no competitor publishes it.
9. **Emails.** Every signup posts to Shopify's customer form. Submit one after launch to confirm it lands in Shopify customers. Signups are tagged (`restock-4in`, `restock-5in`, `batch-alerts`, plus `engine-cummins` and so on when known), so you can email only the people waiting on that size. Turn off the current theme's "Get drop alerts" and rebrand popups.

## Day to day

- **Sold out?** Set `available: false` for that size in `src/data/catalog.ts` and push. Pre-order disappears and the email form opens in its place. Change `announcement` in `src/site.config.ts` too.
- **New truck?** Put a short `.mp4` in `public/media/trucks/`, a photo in `src/assets/trucks/`, and add an entry in `src/data/trucks.ts` with the start and end of the closed and open parts.
- **Corner prompt.** `nudge` in `src/site.config.ts` sets how long it waits and how long it stays quiet.

## Where things live

| File | What |
|---|---|
| `src/site.config.ts` | Every setting: announcement bar, concept note, default valve state, corner prompt, checkout domain, policies, newsletter, install video, contact, social links |
| `src/data/catalog.ts` | Both products: price, in stock or not, Shopify variant ID, specs, box contents, fitment, photos |
| `src/data/trucks.ts` | Every truck people can hear, and where each clip is open or closed |
| `src/components/Checkout.astro` | The step before Shopify, with the terms copied from the current cart |
| `src/components/Notify.astro`, `Nudge.astro` | Stock emails beside the product, and the corner prompt |
| `src/data/content.ts` | FAQ, install steps, tools, Instagram quotes, the electric-vs-vacuum table |
| `src/components/ValveDemo.astro` | The product photo with the exhaust path traced over it |
| `src/components/ValveSwitch.astro`, `src/scripts/valve.ts` | The switch and the quiet/loud state |
| `src/styles/global.css` | Both modes (top of file) and all styles |
| `src/lib/checkout.ts` | Builds the Shopify cart link (unit-tested) |
| `tests/` | Checkout tests, the browser walk-through, CSP check |

**Security headers.** `public/_headers` allows exactly one inline script, the valve bootstrap in `src/layouts/Base.astro`, by its hash. If you edit that script, rebuild and replace the hash with the output of:

```sh
python3 -c "import re,hashlib,base64;h=open('dist/index.html').read();s=re.search(r'<script>(.*?)</script>',h,re.S).group(1);print('sha256-'+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())"
```

Then check it with `PORT=4331 node tests/e2e/csp-serve.mjs dist` in one terminal and `node tests/e2e/csp-check.mjs` in another.

`PRODUCT.md`, `DESIGN.md`, `COMPARISON.md` and `AUDIT.md` explain the product facts, the design system, how it scores against the current site and five competitors, and the final audit.
