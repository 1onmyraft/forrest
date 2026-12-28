# Product

<!-- impeccable:product-schema 1 -->

Every fact comes from hmdperformance.com as read on December 21, 2026 (prices, stock and install steps rechecked December 27) and HMD's policy document. Facts marked _(inferred)_ need HMD's confirmation.

## Platform

web

## Stack

delegated: static Astro site with "Buy now" handing off to HMD's existing Shopify checkout through cart permalinks. Shopify keeps payments, tax, order emails, policies and fulfillment; the site is files on free hosting.

## Users

Diesel truck owners (Ram, Ford, GM; 4" and 5" exhaust) who found HMD on Instagram or TikTok, mostly on phones _(inferred)_. They want to know how loud it gets, whether it fits their truck, what's in the box, how hard the install is, when it ships, and what happens if something goes wrong.

## Product Purpose

Sell two variable exhaust mufflers and cut the questions that stall a $500–$700 purchase. Success: a visitor understands how the switch works, picks the right size, and orders without emailing first.

## Positioning

Electric valve plus a hardwired illuminated switch in the cab, with no vacuum pump box, vacuum lines or key fob. Hand-fabricated 304 stainless, TIG-welded and back purged, by a crew of three who prototype and test on their own trucks. The muffler loop is part of the valve body, so one part replaces a cutout plus a muffler _(inferred from the product photos)_.

## Operating Context

Small crew in California. In stock since December 28, 2026 (told to us by HMD; Shopify's own pages still said pre-order that day); in-stock orders ship in 2–5 business days per the Shipping Policy. They answer email themselves within 24 hours. Shipping to the US and Canada. Social: Instagram @hmd.performance, TikTok @hmd.fabs, YouTube @hmdfab.

## Capabilities and Constraints

- Two products: 4" ($499.99, 30" × 14") and 5" ($699.00, 25" × 14", full 5" valve). V-band versions announced, no date.
- Legal wording comes only from HMD's "New Policy Pages" document (December 25, 2026): the seven policy pages, the checkbox "I have read and agree to the Terms of Service and Return & Refund Policy.", and the use sentence from Terms section 2, shown at checkout and in the footer. HMD's rules: paste it exactly, add no other checkboxes, disclaimers or notices, don't reuse the old site's FAQ, and don't raise road legality anywhere else.
- The buy link skips the Shopify cart, so the checkout step must stay; it's the only place the checkbox appears. The agreement is saved on the order.
- Warranty: Limited Lifetime Weld Warranty on the welds for the original buyer; 2 years on the valve actuator and harness. The switch isn't named either way (HMD's open decision). The document also mentions V-band mufflers and intake horns, which the store doesn't sell yet.
- Legal entity: HMD Fabrications LLC. HMD's own FAQ is coming separately.
- Checkout, policies, tax and currency (USD/CAD) stay in Shopify.
- No measured sound levels exist. Don't print dB numbers or "X times louder".

## Brand Commitments

- Name: HMD Performance, formerly HMD Fabs. Tagline: "Loud when you want it, quiet when you need it."
- Real photography: product studio shots, weld close-ups, the founders, customer trucks.

## Evidence on Hand

- Product photos, weld close-ups, two truck photos, a founders group portrait and three individual portraits (`src/assets/photos/`).
- HMD's December 2026 product shoot: 52 photos (Canon EOS R, edited December 19, 2026) on a flat `#f1ecf2` backdrop, shared through Google Drive. Originals live outside the repo in `~/Developer/hmd-assets/drive/`; the 11 used on the site are in `src/assets/photos/shoot/`. They show the current muffler (slip-fit and V-band ends), the actuator and butterfly plate, the switch, the braided harness, band and V-band clamps, and the foam-packed box.
- What the shoot changed: the switch in the kit is a round illuminated 12V push button, so the site says "illuminated switch" instead of the store's "toggle switch"; the harness is braided; it ships in a cut foam insert; V-band versions exist as finished parts.
- Open questions for HMD: which shoot photos are the 4" and which the 5" (until then, shoot photos appear only where size doesn't matter, and the per-size galleries keep the store's photos); whether the switch latches or is momentary; what the stainless intake-style part in photos 0I1A2760–2805 is. That part isn't on the store, so it's left off the site.
- Install guide PDF and install video (YouTube hm-bLks5KKE).
- HMD's TikTok (@hmd.fabs, 34 videos). The trucks, engines, muffler sizes, open/closed labels and quotes in `src/data/trucks.ts` come from its captions, on-screen text and speech. Copies are in `~/Developer/hmd-assets/tiktok/`.
- `IMG_7128.MOV` (November 12, 2026, `~/Developer/hmd-assets/video/`): the switch sound. The same shot is captioned on TikTok: open until 4.4 s, closed until 7.4 s, then open.
- Giuseppe on video (TikTok, February 7, 2026): the first prototype was two years earlier, "big and not effective enough. We kept refining until we had a product we were proud to run"; and "we had to outsource manufacturing... this is our design."
- Open questions from the videos: the fifth-gen Ram's open and closed labels were set by ear and measurement, not from a caption; the Longhorn's muffler size.
- Four Instagram comments with handles, quoted on the current site.
- The current site shows "4.9/5.0" with no source or count. Not used until a review app supplies it.

## Product Principles

1. Show how the valve works before asking for money.
2. Put fit, ship date, warranty, returns and contact next to the buy button.
3. Only HMD's own facts and photos; anything unmeasured stays unsaid.
4. Product, terms, Shopify: one short step between them.
5. Talk like the three of them, not like a brand.

## Accessibility & Inclusion

WCAG 2.2 AA. The switch is a real `role="switch"` control. Reduced motion stops the flow animation and keeps the state change.
