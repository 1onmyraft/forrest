# Design

## Direction contract

- **Thesis:** the site works like the product. One switch flips the whole page from quiet to loud. Refused default: a black-and-red "aggressive" truck-parts template with a dark hero photo and a sale banner.
- **Own world:** polished 304 stainless in a graphite shop (the closed, quiet page) and at night (the open, loud page), lit by HMD's own orange. No white or near-white page in either mode: that's the owner's call, and flipping from white to black felt like a flashbang. Heat tint is the real color run on stainless (straw, bronze, violet, blue), and it only appears where heat or flow is shown.
- **Story:** see the valve open on the real product, pick a size at true scale, check fit, install and legal scope, then pre-order straight into Shopify checkout.
- **First viewport:** the tagline as two lines where the active line is wide and heavy and the other is narrow and light. The real side-profile photo with exhaust flow drawn through it. A working copy of the illuminated push button that ships in the kit. Both prices and Pre-order links, with the ship window and legal line.
- **Signature interaction:** the valve switch, in the header on every page and large in the hero and product pages. Flipping it rotates the valve, reroutes the flow (through the muffler loop when closed, straight through when open), widens the display type, takes the page from graphite to black and amber to orange, and plays the real thing: the valve closing or opening on a 6.7 Power Stroke at idle, cut from HMD's own video at the moment the valve moves.

## Modes

All color and type values live in `[data-mode]` blocks at the top of `src/styles/global.css`.

| Token | Closed (quiet) | Open (loud) |
|---|---|---|
| `--bg` | `#3a3d41` graphite | `#0d0e0f` night |
| `--bg-raised` | `#43474b` | `#17191b` |
| `--plate` (the store's white-background photos are multiplied onto this, so white turns grey) | `#a9adb2` | `#a9adb2` |
| `--ink` | `#f0eee9` | `#f0eee9` |
| `--ink-muted` | `#c9ccd0` | `#a7abaf` |
| `--line` | `#54585d` | `#2b2e32` |
| `--accent` (buttons, active headline, prices) | `#f5b335` amber | `#ff5b1f` orange |
| `--heat-1…4` (flow only) | `#9a5b16 #7a3f12 #5b3f84 #2f4f9a` | `#f2c46a #d98a3a #a070d0 #5f86e8` |

`--hot` `#ff5b1f` is the orange from HMD's current store. It's the same in both modes and owns whole bands: the top bar, "Wanna hear it on your engine?" and the trucks page header, always with near-black text. Small orange text only goes on black, never on graphite (3.6:1).

Shoot photos are cut out (transparent), so parts sit straight on the page.

## Type

**Archivo**, variable (`wdth` 62–125, `wght` 100–900), upright and italic, self-hosted (90 + 102 KB). Headings, buttons, prices and truck names are heavy wide italics: related to the chrome logo, not a copy of it. Display text reads `--display-wdth` / `--display-wght`: 104 / 820 closed, 125 / 900 open (112 wide on phones). Body copy stays upright at 100 width, 400 weight.

## Voice

First names, first person, plain words. Real shop photos and the first prototype instead of brand talk. "Hand-fabricated" is HMD's wording; don't write that the three founders build each one, because Giuseppe says on video that manufacturing is outsourced.

## Email

No popup on arrival. The form asks for first name and email only, and lives beside each product and in the footer. The corner prompt is a small bar: 15 seconds plus real scrolling (past the buy box on a product), never while something is playing or being filled in, once per 60 days.

## Motion

- The switch: valve plate rotates 90° over 420 ms on `cubic-bezier(0.23, 1, 0.32, 1)`. The flow crossfades, and the page colors cross over 450 ms (only while switching, so loads never animate).
- Flow: dashes move along the path, slower through the loop and faster straight through.
- Truck clips cut straight in and out; one sound plays at a time across the whole site.
- Buttons press to 0.97. Hover effects only on fine pointers.
- Reduced motion: no flow movement and no plate rotation; the state still changes instantly.
