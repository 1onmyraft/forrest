// Single source for every product fact. Copied from hmdperformance.com on December 21, 2026.
// Prices are in cents. Shopify charges its own price at checkout; keep these in sync.
import type { ImageMetadata } from "astro";
import m4Angle from "../assets/photos/m4-angle.jpg";
import m4Side from "../assets/photos/m4-side.jpg";
import m4Valve from "../assets/photos/m4-valve.jpg";
import m4ValveWeld from "../assets/photos/m4-valve-weld.jpg";
import m4Tig from "../assets/photos/m4-tig.jpg";
import m4Kit from "../assets/photos/m4-kit.jpg";
import m5Angle from "../assets/photos/m5-angle.jpg";
import m5Side from "../assets/photos/m5-side.jpg";
import m5Kit from "../assets/photos/m5-kit.jpg";
import m5Weld1 from "../assets/photos/m5-weld-1.jpg";
import m5Weld2 from "../assets/photos/m5-weld-2.jpg";
import m5Weld3 from "../assets/photos/m5-weld-3.jpg";
import cut4 from "../assets/photos/muffler-4-side.png";
import cut5 from "../assets/photos/muffler-5-side.png";

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

/** A side-profile cutout with the exhaust path traced over it (used by ValveDemo). */
export interface Figure extends Photo {
  /** Caption under the drawing. */
  note: string;
  /** Width of the coordinate system the geometry is written in; defaults to the image's pixel width. */
  viewW?: number;
  pipeY: number;
  valveX: number;
  valveR?: number;
  /** Closed-valve route: along the pipe, up through the loop and canister, back down. */
  loop: string;
  /** The photo has a floor shadow that should fade out at the bottom. */
  floorShadow: boolean;
}

export interface Product {
  /** Matches the Shopify handle, so URLs stay the same as the current store. */
  handle: string;
  size: 4 | 5;
  name: string;
  short: string;
  price: number;
  shopifyVariantId: string;
  available: boolean;
  shipping: string;
  /** Listed dimensions, inches. */
  length: number;
  height: number;
  summary: string;
  features: string[];
  specs: [string, string][];
  inBox: string[];
  fitment: string;
  photos: Photo[];
  /** Side profile with the background removed; drawn at true relative scale. */
  cutout: Figure;
  /** HMD's own TikTok sound clip for this size. */
  clip: { id: string; title: string; length: number };
}

const sharedSpecs = (size: number, length: number, height: number): [string, string][] => [
  ["Material", "304 stainless steel"],
  ["Construction", "Fully TIG-welded, back purged"],
  ["Inlet / outlet", `${size}" OD`],
  ["Dimensions", `${length}" × ${height}"`],
  ["Valve", "12V electronically actuated"],
  ["Control", "Illuminated 12V switch (included)"],
  ["Electrical", "5A fused harness (included)"],
  ["Mounting", `2 × ${size}" OD band clamps (included); tack weld recommended`],
  ["Finish", "Polished stainless"],
  ["Designed in", "California, USA"],
];

const features = (size: number) => [
  "TIG-welded 304 stainless steel, back purged for a clean internal weld",
  "Electronically actuated valve, controlled by a switch in the cab",
  "Open for a deeper, louder note; closed for a quieter one",
  "Complete ready-to-use wiring harness, includes 5A fuse",
  "Heat and water-resistant harness routes from valve into the cab",
  `Universal ${size}" OD`,
];

const inBox = (size: number) => [
  `1 × ${size}" Variable Muffler`,
  `2 × ${size}" OD band clamps`,
  "1 × Braided wiring harness with illuminated switch and 5A fuse",
  "1 × Installation guide",
];

const SHIPPING = "Pre-order. Ships 4–5 weeks from your order; current pre-orders are expected to ship mid to late January 2027.";

export const products: Product[] = [
  {
    handle: "new-4-variable-muffler",
    size: 4,
    name: '4" Variable Muffler',
    short: '4"',
    price: 49999,
    shopifyVariantId: "44283444789290",
    available: true,
    shipping: SHIPPING,
    length: 30,
    height: 14,
    summary:
      "For 4\" diesel exhaust. An illuminated switch in the cab opens the valve for a deeper, more aggressive tone and closes it for a quieter note.",
    features: features(4),
    specs: sharedSpecs(4, 30, 14),
    inBox: inBox(4),
    fitment:
      "Works with most 4\" diesel exhaust setups. Installation may require cutting existing exhaust and clamping or welding into place. If you're unsure about fitment for your truck, message us before ordering.",
    photos: [
      { src: m4Angle, alt: '4" Variable Muffler, three-quarter view' },
      { src: m4Side, alt: '4" Variable Muffler, side profile' },
      { src: m4Valve, alt: "Electric valve actuator on the 4\" muffler" },
      { src: m4ValveWeld, alt: "Valve and weld close-up" },
      { src: m4Tig, alt: "TIG-welded seam where the loop meets the main pipe" },
      { src: m4Kit, alt: '4" kit: muffler, two band clamps, wiring harness with switch' },
    ],
    cutout: {
      src: cut4,
      alt: '4" Variable Muffler, side profile',
      note: 'Simplified drawing over the real 4" muffler.',
      pipeY: 370,
      valveX: 317,
      loop: "M 0 370 H 160 C 192 370 192 350 192 320 V 210 C 192 150 225 122 290 122 H 610 C 680 122 712 150 712 210 V 320 C 712 350 718 370 745 370 H 890",
      floorShadow: true,
    },
    clip: { id: "7710292462094470430", title: '4" on a 6.7 Power Stroke', length: 34 },
  },
  {
    handle: "new-5-variable-muffler",
    size: 5,
    name: '5" Variable Muffler',
    short: '5"',
    price: 69900,
    shopifyVariantId: "44283445280810",
    available: true,
    shipping: SHIPPING,
    length: 25,
    height: 14,
    summary:
      "For 5\" diesel exhaust, with a full 5\" high-flow internal valve. Open it up for a deeper, more aggressive tone; close it down for towing and early starts.",
    features: features(5),
    specs: [["Valve size", '5" high-flow internal valve'], ...sharedSpecs(5, 25, 14)],
    inBox: inBox(5),
    fitment:
      "Fits most 5\" diesel exhaust setups. Installation may require cutting existing exhaust and clamping or welding into place. If you're unsure about fitment for your truck, message us before ordering.",
    photos: [
      { src: m5Angle, alt: '5" Variable Muffler, three-quarter view' },
      { src: m5Side, alt: '5" Variable Muffler, side profile' },
      { src: m5Weld1, alt: "Valve actuator and welded loop on the 5\" muffler" },
      { src: m5Weld2, alt: "TIG weld where the loop joins the canister" },
      { src: m5Weld3, alt: "Heat-tinted weld bead on the 5\" muffler" },
      { src: m5Kit, alt: '5" kit: muffler, two band clamps, wiring harness with switch' },
    ],
    cutout: {
      src: cut5,
      alt: '5" Variable Muffler, side profile',
      note: 'Simplified drawing over the real 5" muffler.',
      pipeY: 363,
      valveX: 390,
      loop: "M 0 363 H 205 C 238 363 238 340 238 305 V 200 C 238 142 270 115 330 115 H 650 C 712 115 742 142 742 200 V 305 C 742 340 748 363 780 363 H 958",
      floorShadow: true,
    },
    clip: { id: "7602662081518783775", title: '5" sound demo', length: 47 },
  },
];

/** Smallest first. */
export const bySize = [...products].sort((a, b) => a.size - b.size);

export function findProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
