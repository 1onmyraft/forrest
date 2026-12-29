# HMD Performance redesign

A complete redesign of hmdperformance.com: home, shop and size comparison, both product pages, a page to hear nine real trucks, install guide, about, contact, FAQ, seven policy pages, 404, sitemap and structured data. The signature feature is the valve switch. Press the valve in the photo, or the switch beside it, and the valve opens on HMD's own product photo, the exhaust reroutes, and the whole site goes from quiet to loud, with the real sound of the valve moving.

It's a static site with nothing to keep running. "Buy now" shows the order and one required checkbox, then opens HMD's existing Shopify checkout with the item, the quantity and the buyer's agreement filled in, so Shopify keeps handling payment, tax, order emails and fulfillment.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
npm run check      # type check
npm test           # checkout link tests
npm run preview -- --port 4330 --host 127.0.0.1   # serve the build, then in another terminal:
npm run test:e2e   # browser walk-through (blocks every external request)
npm run theme      # builds the Shopify theme into dist-theme/ and dist-theme.zip
```

## Preview

Every push to `main` publishes the site to https://1onmyraft.github.io/forrest/ (`.github/workflows/preview.yml`). The preview builds with `SITE_BASE=/forrest` so links work under that folder, and `PUBLIC_PREVIEW=1` so search engines skip it. GitHub Pages ignores `public/_headers`, so the security headers only apply once it's hosted on Cloudflare Pages or Netlify.

## Going live on Shopify

The site is also a Shopify theme, so Forrest runs everything from Shopify: price, stock, photos and new products update by themselves, and the domain doesn't change.

```sh
npm run launch-kit   # writes dist-launch/: hmd-theme.zip and START HERE.html
```

`START HERE.html` has the steps in order, with a copy button for every policy and page that has to be pasted. Uploading doesn't touch the live site; publishing does, and publishing the old theme again undoes it.

Confirm with HMD first: the trucks in `src/data/trucks.ts` and that their owners are fine with being shown; the four Instagram quotes; the height of the new mufflers (it isn't shown anywhere until they give it); which end of the muffler is the inlet (the drawings put it at the valve end).

**Once the theme is published, Shopify is the source of truth.** Uploading a new zip creates a second theme and doesn't carry over anything changed in Customize.

How the theme is put together:

| Where | What |
|---|---|
| `theme/` | The hand-written Shopify files. Class names match the preview site, so both use `src/styles/` |
| `theme/extra.css` | Styles only the theme needs: cart, Shopify's policy pages, photo grids of any length |
| `scripts/build-theme.mjs` | Adds the styles, scripts, fonts, photos and clips. Clips are packed as `.json`, because Shopify may refuse raw video files in a theme (`src/scripts/media.ts` unpacks them) |
| `theme/sections/main-page.liquid` | Picks the design for Hear it, Installation, About us, Contact and FAQ by the page's handle |
| `theme/snippets/truck.liquid` | The trucks. A new one also needs its id in `theme/snippets/page-hear-it.liquid` |

`theme/snippets/product-kind.liquid` recognizes HMD's products by title. The 4" and 5" slip-fit mufflers get the valve drawing, specs and fitment notes. Any other product shows its photos, versions and description from Shopify.

### Alternative: a separate site

Only if HMD ever wants the site off Shopify. Stock and prices then have to be typed into `src/data/catalog.ts`.

1. **Cloudflare.** Workers & Pages → create a Pages project → connect the GitHub repo `1onmyraft/forrest`. Build command `npm run build`, output folder `dist`, environment variable `NODE_VERSION` = `24`. Check the `.pages.dev` address it gives you.
2. **Shopify's new address.** In Squarespace Domains (where hmdperformance.com lives), add a CNAME record: host `shop`, value `shops.myshopify.com`. In Shopify, Settings → Domains → Connect existing domain → `shop.hmdperformance.com`, follow any TXT step it asks for, then make it the primary domain.
3. **This repo.** In `src/site.config.ts` set `storeDomain` to `shop.hmdperformance.com` and `optOutForm` to `https://shop.hmdperformance.com/pages/data-sharing-opt-out`. Push. Do steps 2 to 4 in one sitting: checkout links depend on them.
4. **Point www here.** In the Pages project, Custom domains → add `www.hmdperformance.com` first. Then in Squarespace change the existing `www` CNAME from `shops.myshopify.com` to the `.pages.dev` address, and replace the root records (A `23.227.38.65`) with a forwarding rule to `https://www.hmdperformance.com`. Leave the MX and TXT records alone; they run HMD's email. Don't change the nameservers.
5. **Test.** Place one real order and refund it: "Policies agreed" should appear on the order. Submit one email signup and find it in Shopify → Customers.

`public/_redirects` sends old cart, account and order-status links to `shop.`. `public/_headers` sets the security headers. The concept note in the footer and the "don't index" tag appear only on the GitHub preview, so there's nothing to switch off.

### Later

- **Reviews.** Install a review app in Shopify, then show the real average and count.
- **Sound.** One controlled recording per size (same truck, same mic spot, closed then open, with a phone dB reading) would be the strongest proof in the category.
- **Emails.** Signups are tagged `new-parts`, `new-parts-4in`, `restock-4in` and so on, plus `engine-cummins` when known, so HMD can email only the right people.

## Day to day (preview site)

- **Sold out?** Set `available: false` for that size in `src/data/catalog.ts` and push. Buy now disappears and the email form opens in its place. The site can't see Shopify's stock, so do this as soon as a size runs out. Change `announcement` in `src/site.config.ts` too.
- **Price change?** Change it in Shopify and in `src/data/catalog.ts`. Shopify always charges its own price.
- **Policy change?** Change it in Shopify and in `src/data/policies/`, and update `policiesUpdated`.
- **New truck?** Put a short `.mp4` in `public/media/trucks/`, a photo in `src/assets/trucks/`, and add an entry in `src/data/trucks.ts` with the start and end of the closed and open parts.
- **Email popup.** `popup.afterPages` in `src/site.config.ts`: how many pages someone scrolls through before it opens. Once per visit, never after they sign up.
- **Coming next.** `upcoming` in `src/data/catalog.ts` lists the V-band mufflers and the intake horn kit. In the Shopify theme each one leaves that list when a product with that name is on the store.

## Where things live

| File | What |
|---|---|
| `src/site.config.ts` | Every setting: announcement bar, default valve state, email popup, Shopify's address, install video, contact, social links |
| `src/data/catalog.ts` | Both products: price, in stock or not, Shopify variant ID, specs, box contents, fitment, photos |
| `src/data/trucks.ts` | Every truck people can hear, and where each clip is open or closed |
| `src/components/Checkout.astro` | The step before Shopify, with the one required checkbox |
| `src/data/policies/*.md` | The policy text, exactly as HMD wrote it |
| `src/styles/colors.css` | Every color, for the valve closed and open |
| `src/components/Notify.astro`, `EmailPopup.astro` | Email signup beside the product, and the popup (timing in `src/scripts/email.ts`) |
| `src/scripts/zoom.ts` | Full-screen product photos with zoom |
| `src/data/content.ts` | Questions (answers come from the policies; swap in HMD's own FAQ when it arrives), install steps, tools, Instagram quotes, the electric-vs-vacuum table |
| `src/components/ValveDemo.astro` | The product photo with the exhaust path traced over it |
| `src/components/ValveSwitch.astro`, `src/scripts/valve.ts` | The switch and the quiet/loud state |
| `src/styles/global.css` | All styles |
| `src/lib/checkout.ts` | Builds the Shopify cart link (unit-tested) |
| `tests/` | Checkout tests, the browser walk-through, CSP check |

**Security headers.** `public/_headers` allows exactly one inline script, the valve bootstrap in `src/layouts/Base.astro`, by its hash. If you edit that script, rebuild and replace the hash with the output of:

```sh
python3 -c "import re,hashlib,base64;h=open('dist/index.html').read();s=re.search(r'<script>(.*?)</script>',h,re.S).group(1);print('sha256-'+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())"
```

Then check it with `PORT=4331 node tests/e2e/csp-serve.mjs dist` in one terminal and `node tests/e2e/csp-check.mjs` in another.

`PRODUCT.md`, `DESIGN.md`, `COMPARISON.md` and `AUDIT.md` explain the product facts, the design system, how it scores against the current site and five competitors, and the final audit.
