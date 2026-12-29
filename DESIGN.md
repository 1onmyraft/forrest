# Design

## Direction contract

- **Thesis:** the site works like the product. One switch flips the whole page from quiet to loud. Refused default: a black-and-red "aggressive" truck-parts template with a dark hero photo and a sale banner.
- **Own world:** polished 304 stainless in the shop (the closed, quiet page) and at night (the open, loud page). No white or near-white page in either mode: that's the owner's call, and flipping from white to black felt like a flashbang. Heat tint is the real color run on stainless (straw, bronze, violet, blue), and it only appears where heat or flow is shown.
- **Story:** see the valve open on the real product, pick a size at true scale, check fit, install and warranty, then pre-order straight into Shopify checkout.
- **First viewport:** the tagline as two lines where the active line is wide and heavy and the other is narrow and light. The real side-profile photo with exhaust flow drawn through it. A working copy of the illuminated push button that ships in the kit. Both prices and Pre-order links, with the ship window, then the warranty, cancel and return terms.
- **Signature interaction:** the valve. Press the valve in the photo or the switch beside it, on the home and product pages. It rotates, reroutes the flow (through the muffler loop when closed, straight through when open), takes the page from its quiet colors to its loud ones, and plays the real thing: the valve closing or opening on a 6.7 Power Stroke at idle, cut from HMD's own video at the moment the valve moves.

## Colors and modes

HMD's pick (December 28, 2026): one accent that never changes. Charcoal when the valve is closed, black when it's open, HMD orange (`#ff5b1f`) in both. Opening the valve turns the "Wanna hear it on your engine?" band from dark to full orange. All values are in `src/styles/colors.css`.

| Token | Use |
|---|---|
| `--bg`, `--bg-raised`, `--bg-sunk` | Page, alternate sections and footer, darkest sections and inputs |
| `--accent` / `--accent-ink` | Solid buttons |
| `--accent-text` | Orange as type, a touch lighter on charcoal so small text stays readable |
| `--hot` | Top bar and the "open" play buttons |
| `--band`, `--band-ink`, `--band-title` | "Wanna hear it on your engine?" and the trucks page header |
| `--tile`, `--tile-hi` | The lit bay behind cut-out parts that run off their frame |
| `--plate` | The store's white-background photos are multiplied onto this, so white turns grey |

Rules: no white or near-white page. Text pairs are at least 4.5:1 and control outlines 3:1 in both modes; check both when changing a color. Nothing may move when the switch flips: text that changes sits in a `.stack`, and headings keep one font.

Shoot photos are cut out (transparent), so parts sit straight on the page.

## Type

**Archivo**, variable (`wdth` 62–125, `wght` 100–900), upright and italic, self-hosted (90 + 102 KB). Headings, buttons, prices and truck names are heavy wide italics: related to the chrome logo, not a copy of it. Display text is 104 wide, 820 heavy, the same with the valve open or closed. Body copy stays upright at 100 width, 400 weight.

## Voice

First names, first person, plain words. Real shop photos and the first prototype instead of brand talk. "Hand-fabricated" is HMD's wording; don't write that the three founders build each one, because Giuseppe says on video that manufacturing is outsourced.

## Email

Nothing on arrival. The popup opens once someone has scrolled through two pages, once per visit, never while something is playing or being filled in, and never after they've signed up. It asks for first name and email only. On product pages the signup line sits above Warranty in orange marker lettering (Permanent Marker, used nowhere else).

## Phones

Little text: one line per idea. Anything marked `wide-only` is extra detail that phones leave out. Buy now is always in reach: in the header, or in the bottom bar on product pages. Size, with prices, is chosen in the buy box. Details fold on product pages, Instagram comments swipe sideways. Checked in Safari on an iPhone 17e simulator, where the address bar floats over the bottom of the page: the first buy button must sit above it.

## Motion

- The switch: the valve plate turns, the exhaust path crossfades and the page colors fade, all over 320 ms and together. The colors fade at the root (`@property` in `global.css`), never with a transition on every element: that cancels the plate's and buttons' own movement.
- Flow: the exhaust enters at the valve end of the muffler, so it runs right to left in every photo.
- Dashes move along the path, slower through the loop and faster straight through.
- Truck clips cut straight in and out; short ones repeat to about six seconds, and one sound plays at a time across the whole site.
- A slow ring around the valve says it can be pressed. Its target is at least 44 px on a phone.
- Buttons: one shared rule. They press to 0.97 and their colors fade over 160 ms. Hover effects only on fine pointers.
- Reduced motion: no flow movement and no plate rotation; the state still changes instantly.
