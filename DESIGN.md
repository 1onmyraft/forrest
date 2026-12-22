# Design

## Direction contract

- **Thesis:** the site works like the product. One switch flips the whole page from quiet to loud. Refused default: a black-and-red "aggressive" truck-parts template with a dark hero photo and a sale banner.
- **Own world:** polished 304 stainless on HMD's own studio backdrop (the closed, quiet page) and night with heat-tinted welds (the open, loud page). Heat tint is the real color run on stainless (straw, bronze, violet, blue), and it only appears where heat or flow is shown.
- **Story:** see the valve open on the real product, pick a size at true scale, check fit, install and legal scope, then pre-order straight into Shopify checkout.
- **First viewport:** the tagline as two lines where the active line is wide and heavy and the other is narrow and light. The real side-profile photo with exhaust flow drawn through it. A working copy of the illuminated push button that ships in the kit. Both prices and Pre-order links, with the ship window and legal line.
- **Signature interaction:** the valve switch, in the header on every page and large in the hero and product pages. Flipping it rotates the valve, reroutes the flow (through the muffler loop when closed, straight through when open), widens the display type, and turns the page dark.

## Modes

All color and type values live in `[data-mode]` blocks at the top of `src/styles/global.css`.

| Token | Closed (quiet) | Open (loud) |
|---|---|---|
| `--bg` | `#f1ecf2`, the backdrop of HMD's December 2026 shoot, so those photos sit on the page with no frame | `#0d0e0f` night |
| `--bg-raised` | `#f9f7fa` | `#17191b` |
| `--plate` (ground for the store's white-background photos) | `#ffffff` | `#ffffff` |
| `--ink` | `#16151a` | `#f0eee9` |
| `--ink-muted` | `#4d4853` | `#a7abaf` |
| `--line` | `#d4ccd6` | `#2b2e32` |
| `--accent` (buttons) | `#15171a` | `#e7b04b` straw |
| `--heat-1…4` (flow only) | `#9a5b16 #7a3f12 #5b3f84 #2f4f9a` | `#f2c46a #d98a3a #a070d0 #5f86e8` |

## Type

**Archivo**, variable (`wdth` 62–125, `wght` 100–900), self-hosted as one 90 KB file. Display text reads its width and weight from `--display-wdth` / `--display-wght`: 78 / 640 closed, 125 / 860 open. Body copy stays at 100 width, 400 weight. Numbers in specs use tabular figures.

## Motion

- The switch: valve plate rotates 90° over 420 ms on `cubic-bezier(0.23, 1, 0.32, 1)`. The flow crossfades, and the page colors cross over 450 ms (only while switching, so loads never animate).
- Flow: dashes move along the path, slower through the loop and faster straight through.
- Buttons press to 0.97. Hover effects only on fine pointers.
- Reduced motion: no flow movement and no plate rotation; the state still changes instantly.
