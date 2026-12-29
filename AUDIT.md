# Audit

Run December 21, 2026 against the production build (`npm run build`, served with `npm run preview -- --port 4330`).

## Results

| Check | Result |
|---|---|
| Type check (`npm run check`) | 0 errors, 0 warnings |
| Unit tests (`npm test`): Shopify cart link, quantity clamping, checkout off | 3/3 pass |
| End-to-end, headless Chrome (`npm run test:e2e`), every external request blocked | 11/11 pass: switch reroutes the flow and widens the type; every switch stays in sync; state survives reloads and pages; Space and Enter flip it; quantity stays 1–4 and the Shopify link carries it; product JSON-LD matches the catalog; embeds load only on click; no overflow at 320 or 390 px on any page in either mode; menu closes on Escape; blocked storage; reduced motion; all internal links resolve; unknown URL returns 404; no page errors |
| axe (WCAG 2.2 AA + best practice), 9 pages × 2 modes | 0 violations |
| Lighthouse (mobile), home, both products, shop, install, about | 99–100 in all four categories. LCP 1.4–1.7 s, blocking time 0–103 ms, 0.18–0.28 MB. One home run out of seven scored 78 (TBT 977 ms); the six reruns scored 99–100, so it's counted as run-to-run variance |
| Strict Content Security Policy (`public/_headers`: one hashed inline script, no inline styles), 9 pages × 2 modes, plus the switch and both embeds | 0 violations |
| Impeccable anti-pattern detector, rendered pages | 0 findings (9 advisory one-word-last-line notes fixed with `text-wrap: pretty`) |
| Full-page captures, 9 pages × 2 modes × 390 and 1280, reviewed by eye | No overflow, clipping or broken crops |
| Fresh reviewer agent (no history) | 2 findings: 1 fixed, 1 disproved (below) |

### Re-run after adding the December 2026 shoot (December 22, 2026)

New: the home hero traced over a shoot photo, the switch redrawn as the kit's push button, the quiet page color matched to the shoot backdrop, shoot photos in "One switch", "304 stainless", a V-band preview, and the product pages' valve and in-the-box sections.

| Check | Result |
|---|---|
| Type check, unit tests | 0 errors; 3/3 pass |
| End-to-end (`npm run test:e2e`) | 11/11 pass |
| axe, 9 pages × 2 modes | 0 violations |
| Lighthouse (mobile), home and 4" product | 100 / 100 / 100 / 100 on both. LCP 1.5 s and 1.4 s, 0.25 MB and 0.29 MB |
| Strict CSP, 9 pages × 2 modes | 0 violations |
| Impeccable detector | 0 findings |
| Captures, home and 4" product, 390 and 1280, both modes | Shoot photos sit on the quiet page with no visible edge (backdrop and page both render as 241, 236, 242); flow path re-traced to the new photo's loop legs |

### Re-run after Forrest's feedback (December 22, 2026)

New: graphite and black modes with amber and orange, italic display type, cut-out photos, real switch sound, the trucks page, stock emails, the corner prompt, and the checkout step.

| Check | Result |
|---|---|
| Type check, unit tests | 0 errors; 3/3 pass |
| End-to-end (`npm run test:e2e`), autoplay blocked as in a real browser | 15/15 pass. New: the switch plays the right recording and mute sticks; all 19 truck clips start inside their cut and stop at the end; the terms match the current store word for word and block checkout until ticked; the email form asks only for first name and email and carries the right tags; the corner prompt stays shut on time alone and stays closed once dismissed |
| axe, 10 pages × 2 modes × 390 and 1280, plus the checkout, email form and prompt open | 0 violations |
| Lighthouse (mobile), home, both products, trucks, about | Performance 96–100; accessibility, best practices and SEO 100 |
| Strict CSP, 10 pages × 2 modes, plus switch sound, truck clips and YouTube | 0 violations |
| Impeccable detector, home, trucks and 5" product | 0 findings after wrapping two captions |
| Sold-out build (4" set to `available: false`) | No buy button or checkout; email form opens by itself |

| Found this round | Fix |
|---|---|
| The pre-order link skipped Shopify's cart, and with it the store's required terms checkbox | Checkout step with the same checkbox; pre-order is a button, so no link can bypass it |
| Pressing Open while Closed was playing on the same truck cancelled the new clip (late pause event) | Pauses only count while a clip is running |
| Backdrop left inside the hero muffler's gaps, a pale floor halo on both store cutouts, and a slit in the 5" pipe, all hidden by the old light page | Repaired in the image files; supersedes the CSS mask noted below |
| Sound button made the phone header 30 px too wide | Moved into the phone menu |
| Closing photo covered its own dark overlay | Layer order fixed; text sits clear of the truck |
| A customer's licence plate was readable in one clip | Re-cropped |
| One truck's full video mentions an emissions delete | Truck removed |
| Logo and sound buttons had names that didn't match their text; the top bar was outside any landmark; the swipe gallery wasn't reachable by keyboard | Fixed |

### Re-run after the themes, policies and design reviews (December 27, 2026)

New: five color themes with a preview picker, HMD's seven policy pages, the new checkout checkbox, questions rebuilt from the policies, a phone buy bar, and a shorter home page.

Three independent reviewers (a buyer with a 5" Cummins, an automotive art director, an e-commerce and accessibility designer) reviewed the site twice without seeing each other's notes. Round 1: 7, 7.5 and 8 out of 10, changes needed. Round 2: 9, 8.7 and 9, all approved. All three rank Shop Floor first.

| Check | Result |
|---|---|
| Type check, unit tests | 0 errors; 4/4 pass |
| End-to-end (`npm run test:e2e`) | 19/19 pass. New: the switch stays put when pressed, 320 to 1280 px; clips play for every engine on home, shop and product pages; the checkbox wording is exact, starts unticked, blocks checkout, and the agreement goes with the order; the phone buy bar; the color picker; no road-legality or emissions wording outside the policies |
| Policy pages against HMD's PDF, character by character | 7/7 identical |
| axe, 17 pages in theme 1 and 5 pages in themes 2–5, both modes, 390 and 1280, plus checkout, email form and phone menu open (198 scans) | 0 violations |
| Lighthouse (mobile), home, both products, shop, trucks, refund policy | Performance 96–100, accessibility and best practices 100, SEO 100 (92 on the refund policy, because its text shows a web address as a link; that text is fixed) |
| Strict CSP, 17 pages × 2 modes, plus switch sound, truck clips and YouTube | 0 violations |
| Outside links | All work except three addresses HMD still has to publish on Shopify (see README) |
| Dependencies | `npm audit`: 5 warnings, all in the image tool Astro uses while building. Nothing from it is in the published site |

| Found this round | Fix |
|---|---|
| The color picker's page marker made truck clips on home, shop and product pages vanish when played (caught by two reviewers) | Fixed, with a test |
| Spaces missing before some links ("Write tosupport@...") since the first version: Astro 7 drops the space at a line break | `compressHTML: true` |
| Phone menu covered its own header and had no close button | Hangs from the header, with an X |
| Pressing the switch moved it 26–61 px, so a second tap could open a product | Nothing moves now |
| The 4" cut-out had see-through slits along the pipe; the 5" had chipped ends | Masks repaired from the original photo |
| Every question came from the old FAQ, which HMD doesn't want reused | Replaced with answers from the policies |
| "Current pre-orders ship mid to late January" no longer fits an order placed today | Removed; 4–5 weeks stands |

### Phone round (December 28, 2026)

New: the header switch is gone; the valve in the photo works as a button; only Shop Floor and High-Vis remain; phone changes taken from the comparison with FOX Factory, Rivian and Peak Design (see COMPARISON.md).

| Check | Result |
|---|---|
| Safari on an iPhone 17e simulator (iOS 27), home, both products and trucks | No sideways scrolling, fonts load, valve target 58–72 px. Looked at only: Apple's tap automation needs a password, so taps and sound were checked in Chrome at iPhone size |
| Chrome at 390 × 664, both themes | Pressing the valve opens it and plays the open recording |
| End-to-end, unit tests, type check | 20/20 and 4/4 pass; 0 errors. The 320 px check caught the new header button making the page 17 px too wide; the logo now shortens to HMD there |
| axe, 17 pages in Shop Floor and 5 in High-Vis, both modes, 390 and 1280, plus checkout, email form and menu (108 scans) | 0 violations |

| Found in Safari | Fix |
|---|---|
| Header Pre-order wrapped onto two lines | Fits on one |
| The first buy button sat behind Safari's address bar | Hero tightened; the button clears it |
| "Duramax" dropped onto its own row on the trucks page | All four filters on one row |

### In-stock round (December 28, 2026)

New: orange as the only accent, in-stock wording, and the launch settings. The second theme and the color button are gone.

| Found | Fix |
|---|---|
| The home drawing ran backwards: the exhaust entered at the end far from the valve. In HMD's Denali video, filmed from the passenger side, the valve sits toward the front of the truck, and both product drawings already showed it that way | Home flow reversed, with a test that every drawing enters at the valve end |
| Orange type on the lighter charcoal was 4.3:1 | Lightened slightly; 4.6:1 |

## Found and fixed

| Issue | Fix |
|---|---|
| Flow line traced the outer edge of the muffler loop, not the tube | Re-traced the paths from the photo's pixel grid for both sizes |
| Flow extended 40 px past the photo, causing 20 px of sideways scroll on phones | Paths end at the photo's edges |
| Product cutouts kept a gap inside the loop and the floor shadow | Large enclosed white regions are cleared. Two attempts at pixel-cutting the shadow ate into the pipe's chrome and were reverted; a CSS mask fades the bottom 10% instead |
| Header too wide at 390 and 320 px (wordmark + switch + menu) | Tighter wordmark below 420 px; switch label hidden below 360 px (its accessible name stays) |
| "TROUBLESHOOTING" at 125% width overflowed phones in loud mode | Loud width capped at 112% under 480 px; display headings may break a word only if it can't fit |
| Phone hero: no "what is it" line, and prices sat under the fold | One-line description under the headline; smaller switch and tighter spacing on phones |
| Phone product page: the gallery filled the whole first screen | Swipeable strip with the next photo peeking in; name and price now in the first screen |
| Six photos in a 2-column gallery left an orphan | 3-column grid, main photo 2×2: nine cells, no gaps |
| Product page 38 px too wide at 320 px | Grid track `minmax(0, 1fr)`; long email can wrap |
| About page 3 px too wide at 320 px (email inside a button) | Button says "Email us"; the address moved into the sentence; all mailto links may wrap |
| Contact email broke mid-word on desktop ("…perfor/mance.c/om") | Sized to fit on one line from 320 px up |
| Header switch named "Exhaust valve open" while closed (reviewer) | Named "Exhaust valve"; `aria-checked` carries the state |
| Astro inlined three small scripts, so the CSP would need hashes that change with every edit | Scripts ship as files (`assetsInlineLimit: 0`); one stable hash |
| Client script imported the catalog for one constant, which would pull image metadata into the browser bundle | `MAX_QTY` moved into `checkout.ts` |
| "Full open to near-silent" is unmeasured and contradicts HMD's own FAQ ("noticeably quieter") | Replaced with "Open for a deeper, louder note; closed for a quieter one" |
| "Filmed by HMD on a customer truck" wasn't verified | "From HMD's TikTok" |
| Damage answer promised a repair or refund the policy only gives "if approved" | Matches the policy wording |
| Two quotes had been trimmed or had punctuation changed | Restored verbatim, emoji included |

## Reviewed and kept

- **"Fits most 5" diesel exhaust setups."** The reviewer flagged this as stronger than the live site. It's in the live 5" description verbatim (`/products/new-5-variable-muffler.js`), so it stays.

## Not checked

1. **Real phones and other browsers.** Captures and tests used headless Chrome. Safari and Firefox weren't run; both support variable `font-stretch` and CSS masks, but that's not verified here.
2. **Live checkout.** The pre-order links are built and unit-tested against HMD's real variant IDs, but no cart link was opened, so nothing was added to HMD's store.
3. **Emails.** The forms post to Shopify's customer endpoint; none was submitted, to avoid creating a real subscriber. Shopify may show its own captcha page after submitting.
4. **How it sounds.** Clips were cut by HMD's captions and by measuring the audio; nobody has listened to them on phone speakers. YouTube playback itself wasn't tested (external requests were blocked).
5. **Size.** Settled by HMD: both mufflers are 30" long; 4" versions are 11" tall, 5" versions 12".
6. **Legal.** The off-highway wording is HMD's own, unchanged. No one checked it for any state.

### HMD's changes, on the site and the Shopify theme (December 28, 2026)

Both mufflers are 30" long; the 4" is 11" tall, the 5" is 12". Old-muffler photos are gone. Five products: two for sale, three under "Coming next". Seven trucks. Headline in one font, far less text on phones, product photos that zoom, and the email popup.

The theme was tested on a local stand-in for Shopify with the store's real product data, not on the store itself.

| Check | Result |
|---|---|
| Browser walk-through, site and theme | All 21 steps pass on both |
| Shopify's own theme check, 77 files | No offenses |
| Theme only: sold out, 2 left, V-band and intake horn products added later, cart, popup's thank-you | Pass |
| axe, both modes, 390 and 1280, including the open photo and popup (124 scans) | 0 violations |

Still to check on the store: one real order, one real signup, and the opt-out form on Your Privacy Choices.
