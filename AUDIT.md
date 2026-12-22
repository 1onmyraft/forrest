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
3. **Newsletter.** The form posts to Shopify's customer endpoint; it wasn't submitted, to avoid creating a real subscriber.
4. **Embeds playing.** Tests confirm the YouTube and TikTok frames load the right IDs on click (external requests were blocked); playback itself and the clips' audio weren't reviewed.
5. **Dimension labels.** "30" × 14"" is read as length × height from the photos; HMD should confirm.
6. **Legal.** The off-highway wording is HMD's own, unchanged. No one checked it for any state.
