# How the redesign compares

Checked December 21, 2026. Competitor scores and their Lighthouse runs come from the research pass (pages read with notes, one Lighthouse run per URL, so expect ±10 points of variance on their side). The redesign is scored on the same rubric, measured against its production build (`npm run build`, served locally).

Sites: **HMD now** = hmdperformance.com today, **VT** = Valvetronic Designs (the vacuum kit with a key fob), **QTP** = Quick Time Performance electric cutout, **GD** = Glory Days Thunder Muzzle, **SPE** = SPELAB cutout, **XF** = XForce Varex.

0 = missing, 1 = partly there, 2 = done well. ★ = can only rise with a real-world input from HMD (see the last section).

## Against the current site, December 22, 2026

What Forrest asked for, and what changed:

| On the site now | In the redesign |
|---|---|
| White "Get drop alerts" popup over the page on arrival, on every page including the cart; asks for full name | No popup on arrival. "Email me when the next batch is ready" sits beside each product and asks for first name and email. A small corner bar appears only after 15 seconds and real scrolling, once per 60 days |
| Rebrand card in the corner, stacked with the popup, plus a rebrand line in the top bar | One quiet line in the orange bar and one in the footer |
| Orange buttons and bands on black | The same orange (`#ff5b1f`), used bigger: top bar, "Wanna hear it on your engine?", trucks page. Amber when the valve is closed |
| Condensed upright headings | Heavy wide italics, related to the logo without copying it |
| No sound anywhere | The switch plays a real valve opening and closing; nine trucks play open and closed |
| "Sold out" ends the visit | Sold out swaps the buy button for the stock email form |
| Terms checkbox in the cart | HMD's new checkbox wording in the checkout step; nothing reaches Shopify until it's ticked, and the agreement is saved on the order |
| Founders on the About page only | First names, the first prototype, the shop and Giuseppe's own words on the home page |

| Mobile, December 22, 2026 | Perf | A11y | Best practices | SEO | LCP | Blocking time | Weight |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **Redesign home** | 99 | 100 | 100 | 100 | 1.6 s | 72 ms | 0.45 MB |
| Current home | 63 | 90 | 77 | 100 | 3.5 s | 858 ms | 4.06 MB |
| **Redesign 4" product** | 100 | 100 | 100 | 100 | 1.3 s | 0 ms | 0.49 MB |
| Current 4" product | 85 | 89 | 77 | 100 | 1.8 s | 438 ms | 4.04 MB |

One Lighthouse run each, so allow about ±10 points on the current site's scores.

## Against three strong phone sites, December 28, 2026

Not competitors: brands with good phone sites. Measured in Chrome at 390 px. FOX Factory home, Rivian R1T page, Peak Design backpack page; ours are home and the 5" product page.

| | FOX Factory | Rivian | Peak Design | HMD redesign |
|---|---|---|---|---|
| Popup or cookie box on arrival | No | Yes | Yes | No |
| Buy button always in reach | No | Yes, header | No | Yes, header or bottom bar |
| Sizes chosen in the buy box | n/a | Yes | Yes | Yes, with prices (new) |
| Key numbers at a glance | No | Yes | No | Yes (new) |
| Details fold | n/a | No | Yes | Yes (new) |
| Page length | 6,500 px | 29,700 px | 25,700 px | 12,000 px home, 5,900 px product |
| Loaded on arrival | 15.4 MB | 4.2 MB (home) | 6.6 MB | about 0.5 MB |
| Moving footage up front | Yes | Yes | No | No: photo with a working valve |

Where they're still ahead: FOX and Rivian open with full-screen driving footage, and Peak Design has 1,797 reviews. HMD needs a filmed clip and real reviews for those.

## Informative

| | HMD now | VT | QTP | GD | SPE | XF | **Redesign** |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Specs (dimensions, material, valve, diameters) | 1 | 1 | 1 | 2 | 2 | 1 | **2** |
| Fitment guidance | 1 | 2 | 1 | 1 | 2 | 1 | **2** |
| What's in the box | 2 | 2 | 2 | 0 | 2 | 1 | **2** |
| Install steps, time, tools | 2 | 1 | 1 | 0 | 2 | 0 | **2** |
| How the control works | 2 | 2 | 1 | 1 | 2 | 1 | **2** |
| Sound evidence | 0 | 1 | 1 | 2 | 1 | 0 | **2★** |
| Legal and compliance clarity | 2 | 0 | 1 | 0 | 1 | 0 | **2** |
| Lead time, shipping, returns, warranty near the button | 1 | 2 | 0 | 1 | 2 | 1 | **1★** |
| Price clarity | 2 | 1 | 1 | 2 | 2 | 2 | **2** |
| *Subtotal (/18)* | *13* | *12* | *9* | *9* | *16* | *7* | ***17*** |

## Persuasive

| | HMD now | VT | QTP | GD | SPE | XF | **Redesign** |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| First screen: what, price, where to click | 1 | 1 | 1 | 2 | 0 | 0 | **2** |
| Demonstrates the mechanism | 1 | 2 | 1 | 1 | 1 | 0 | **2** |
| Real social proof | 0 | 2 | 0 | 2 | 1 | 0 | **1★** |
| Founder / maker story | 2 | 1 | 1 | 1 | 0 | 0 | **2** |
| Distinctive look | 0 | 1 | 0 | 1 | 0 | 0 | **2** |
| Offer clarity (ship date, cancellation, bundles, financing) | 1 | 2 | 1 | 2 | 2 | 1 | **2** |
| *Subtotal (/12)* | *5* | *9* | *4* | *9* | *4* | *1* | ***11*** |
| **Total (/30)** | **18** | **21** | **13** | **18** | **20** | **8** | **28** |

The redesign never scores below the current site on any row.

## Speed and accessibility against competitors (Lighthouse, mobile, December 21)

| Page | Perf | A11y | Best practices | SEO | LCP | Blocking time | Weight |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **Redesign home** | 99–100 | 100 | 100 | 100 | 1.6 s | 0–89 ms | 0.26 MB |
| **Redesign 5" product** | 100 | 100 | 100 | 100 | 1.4 s | 0 ms | 0.28 MB |
| HMD now, home | 58 (30 on a first run) | 90 | 77 | 100 | 3.2 s | 1,810 ms | 4.0 MB |
| HMD now, 5" product | 61 | 89 | 77 | 100 | 2.8 s | 2,370 ms | 4.0 MB |
| Valvetronic truck kit | 49 | 86 | 73 | 92 | 3.8 s | 9,590 ms | 6.1 MB |
| Glory Days 5" | 58 | 95 | 73 | 100 | 2.9 s | 2,220 ms | 6.8 MB |
| QTP 5" kit | 34 | 71 | 54 | 85 | 10.0 s | 1,340 ms | 1.4 MB |
| SPELAB 4" | 33 | 87 | 73 | 85 | 6.0 s | 10,240 ms | 9.6 MB |
| XForce Varex 4" | 37 | 92 | 73 | 85 | 7.6 s | 4,730 ms | 4.6 MB |

About 1.3 MB of the current site's 4 MB is hCaptcha, loaded on every page by the newsletter block. The redesign's newsletter form posts to the same Shopify endpoint without loading anything until it's submitted.

## Where the redesign wins

1. **It shows the valve working.** Flip the switch and the valve turns on HMD's own product photo, the exhaust reroutes from the muffler loop to straight through, and the whole page goes from quiet to loud. No competitor demonstrates the mechanism on the actual part.
2. **Price, size and ship window in the first screen.** Both prices and "Pre-order now. Ships 4–5 weeks" show without scrolling. The current hero has no price.
3. **Sizes at true scale.** The 4" (30") and 5" (25") are drawn from their real side profiles at their listed lengths. This also answers a question the current site leaves open: the 5" is the shorter one.
4. **Fit check before buying.** Pipe OD with the tape-measure trick (12.6" around = 4", 15.7" = 5"), the length and height to clear, actuator orientation, and a switched 12V source.
5. **The buy box carries the policies.** Limited lifetime weld warranty, 2 years on the electrics, cancel any time before it ships, 30-day returns if uninstalled, US delivery time, and the founders' email. These are taken from HMD's own policy pages, which the current product page only links to.
6. **Hear it on your engine.** Nine real trucks play open and closed on demand, sorted by Cummins, Power Stroke and Duramax, and the valve switch itself plays the real recording. No competitor lets you compare the two on a truck like yours.
7. **Removed what hurts trust.** It drops the unsourced "4.9/5.0" rating, the unmeasured "near-silent", the 4× marquee and the rebrand popup.
8. **Speed.** Pages are about 7–10× lighter than the current site (0.41–0.56 MB against 4.0 MB), with 1.4–2.8 s LCP and no hCaptcha on page load.
9. **No URL changes.** Every path matches the current store (`/products/new-5-variable-muffler`, `/pages/installation`, …), so search rankings and shared links survive the switch.

## Where it can't win yet ★

These need something from HMD; nothing is missing in the code.

1. **Independent sound evidence.** The trucks page is HMD's own footage; GD embeds third-party reviewers. The strongest move no competitor has made is to record one controlled clip per size (same truck, same mic spot, idle and a rev, closed then open) with a phone dB reading for each.
2. **Counted reviews (VT, GD score 2).** Install a review app in Shopify (Judge.me or Yotpo), then show its average and count. Never type a rating by hand.
3. **Per-truck fitment list.** Cummins, Duramax and Power Stroke notes need HMD's install experience.
4. **Financing.** VT and GD offer Affirm. Shop Pay Installments can be turned on in Shopify if HMD wants it.

## What it deliberately doesn't copy

- Emissions-delete footage or products. A few of HMD's own TikToks don't fit the site for this reason; none is used or linked.
- Street-use hype ("Quiet for the street, riot for the strip") and #1 superlatives.
- Countdown timers, promo-code stacks and catalog menus. HMD sells two SKUs, so one focused path wins.
