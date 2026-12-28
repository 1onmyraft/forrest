# Design

## Direction contract

- **Thesis:** the site works like the product. One switch flips the whole page from quiet to loud. Refused default: a black-and-red "aggressive" truck-parts template with a dark hero photo and a sale banner.
- **Own world:** polished 304 stainless in the shop (the closed, quiet page) and at night (the open, loud page). No white or near-white page in either mode: that's the owner's call, and flipping from white to black felt like a flashbang. Heat tint is the real color run on stainless (straw, bronze, violet, blue), and it only appears where heat or flow is shown.
- **Story:** see the valve open on the real product, pick a size at true scale, check fit, install and warranty, then pre-order straight into Shopify checkout.
- **First viewport:** the tagline as two lines where the active line is wide and heavy and the other is narrow and light. The real side-profile photo with exhaust flow drawn through it. A working copy of the illuminated push button that ships in the kit. Both prices and Pre-order links, with the ship window, then the warranty, cancel and return terms.
- **Signature interaction:** the valve switch, in the header on every page and large in the hero and product pages. Flipping it rotates the valve, reroutes the flow (through the muffler loop when closed, straight through when open), widens the display type, takes the page from its quiet colors to its loud ones, and plays the real thing: the valve closing or opening on a 6.7 Power Stroke at idle, cut from HMD's own video at the moment the valve moves.

## Themes and modes

Five color themes to choose from, each with a quiet (valve closed) and a loud (valve open) half. All values are in `src/styles/themes.css`; components read only the names. The theme in use is `theme` in `src/site.config.ts`; `themePicker` shows the corner picker on the preview.

| Theme | Quiet | Loud |
|---|---|---|
| 1 Shop Floor (default) | Graphite, amber | Black, HMD orange |
| 2 Blackout | Near-black, white headline, orange buttons | Black, orange headline |
| 3 High-Vis | Charcoal, safety yellow, dark sound band | Black, yellow sound band |
| 4 Raw Steel | Steel-grey page, black type, black sound band | Black page, steel sound band |
| 5 Blued Steel | Heat-blued slate, straw gold | Blue-black, gold |

| Token | Use |
|---|---|
| `--bg`, `--bg-raised`, `--bg-sunk` | Page, alternate sections and footer, darkest sections and inputs |
| `--accent` / `--accent-ink` | Solid buttons |
| `--accent-text` | Accent used as type: active headline, prices |
| `--hot` | Top bar and the "open" play buttons |
| `--band`, `--band-ink`, `--band-title` | "Wanna hear it on your engine?" and the trucks page header |
| `--tile`, `--tile-hi` | The lit bay behind cut-out parts that run off their frame |
| `--plate` | The store's white-background photos are multiplied onto this, so white turns grey |

Rules: no white or near-white page. Text pairs are at least 4.5:1 and control outlines 3:1 in all ten halves; check both when changing a color. Nothing may move when the switch flips: text that changes sits in a `.stack`, and headings shrink slightly (`--display-scale`) as their letters widen so line breaks hold.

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
- Truck clips cut straight in and out; short ones repeat to about six seconds, and one sound plays at a time across the whole site.
- Buttons press to 0.97. Hover effects only on fine pointers.
- Reduced motion: no flow movement and no plate rotation; the state still changes instantly.
