// Single source for every product fact. From hmdperformance.com and HMD, December 28, 2026.
// Prices are in cents. Shopify charges its own price at checkout; keep these in sync.
import type { ImageMetadata } from "astro";
import fourKit from "../assets/photos/four/kit.jpg";
import fourSide from "../assets/photos/four/side.jpg";
import fourAngle from "../assets/photos/four/angle.jpg";
import fourValveBand from "../assets/photos/four/valve-band.jpg";
import fourBack from "../assets/photos/four/back.jpg";
import fourWeld from "../assets/photos/four/weld.jpg";
import fourActuator from "../assets/photos/four/actuator.jpg";
import fourInlet from "../assets/photos/four/inlet.jpg";
import fourBody from "../assets/photos/four/body.jpg";
import fourHarness from "../assets/photos/four/harness.jpg";
import fiveKit from "../assets/photos/five/kit.jpg";
import fiveSide from "../assets/photos/five/side.jpg";
import fiveAngle from "../assets/photos/five/angle.jpg";
import fiveActuator from "../assets/photos/five/actuator.jpg";
import fiveBack from "../assets/photos/five/back.jpg";
import fiveWeld from "../assets/photos/five/weld.jpg";
import fiveValveBand from "../assets/photos/five/valve-band.jpg";
import fiveClamps from "../assets/photos/five/clamps.jpg";
import fiveHarness from "../assets/photos/five/harness.jpg";
import fiveSwitch from "../assets/photos/five/switch.jpg";
import fiveBox from "../assets/photos/five/box.jpg";
import cut4 from "../assets/photos/shoot/hero-cut.png";
import cut5 from "../assets/photos/shoot/cut-5.webp";
import vband4 from "../assets/photos/shoot/vband-4.webp";
import vband5 from "../assets/photos/shoot/vband-5.webp";
import horn from "../assets/photos/shoot/horn.webp";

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
  /**
   * Which way the exhaust runs in this photo; "right" if left out. The valve is always nearer the engine end: under a
   * truck in HMD's videos it sits toward the front.
   */
  flow?: "left" | "right";
  /** Closed-valve route, drawn from the engine end: along the pipe, up through the loop and canister, back down. */
  loop: string;
}

export interface Product {
  /** Matches the Shopify handle, so URLs stay the same as the current store. */
  handle: string;
  size: 4 | 5;
  name: string;
  short: string;
  price: number;
  shopifyVariantId: string;
  /** Set to false when it sells out: the buy button is replaced by "Email me when it's back". */
  available: boolean;
  shipping: string;
  /** Inches, end to end and bottom to top. */
  length: number;
  height: number;
  summary: string;
  features: string[];
  specs: [string, string][];
  inBox: string[];
  fitment: string;
  photos: Photo[];
  /** Side profile with the background removed. */
  cutout: Figure;
}

const sharedSpecs = (size: number, length: number, height: number): [string, string][] => [
  ["Material", "304 stainless steel"],
  ["Construction", "Fully TIG-welded, back purged"],
  ["Inlet / outlet", `${size}" OD`],
  ["Length", `${length}"`],
  ["Height", `${height}"`],
  ["Valve", "12V electronically actuated"],
  ["Control", "Illuminated 12V switch (included)"],
  ["Electrical", "5A fused harness (included)"],
  ["Mounting", `2 × ${size}" OD band clamps (included)`],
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

const SHIPPING = "In stock. Ships in 2–5 business days.";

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
    height: 11,
    summary: 'For 4" diesel exhaust. A switch in the cab opens and closes the valve.',
    features: features(4),
    specs: [["Valve size", '4" internal valve'], ...sharedSpecs(4, 30, 11)],
    inBox: inBox(4),
    fitment:
      "Works with most 4\" diesel exhaust setups. It fits in most 30\" muffler sections; if yours is a different length, the pipe has to be cut to fit. If you're unsure about fitment for your truck, message us before ordering.",
    photos: [
      { src: fourKit, alt: '4" kit: muffler, two band clamps, wiring harness with switch' },
      { src: fourSide, alt: '4" Variable Muffler, side profile' },
      { src: fourAngle, alt: '4" Variable Muffler, three-quarter view' },
      { src: fourValveBand, alt: 'Welded valve housing on the main pipe' },
      { src: fourBack, alt: '4" Variable Muffler, back side' },
      { src: fourWeld, alt: 'TIG weld where the loop meets the main pipe' },
      { src: fourActuator, alt: 'Electric valve actuator beside the loop' },
      { src: fourInlet, alt: 'The 4" slip-fit end' },
      { src: fourBody, alt: 'The canister and loop, close up' },
      { src: fourHarness, alt: 'Braided wiring harness with the illuminated switch' },
    ],
    cutout: {
      src: cut4,
      alt: '4" Variable Muffler, side profile, with the actuator on the main pipe',
      note: "Simplified drawing.",
      viewW: 958,
      pipeY: 298,
      valveX: 639,
      valveR: 34,
      flow: "left",
      loop: "M 958 298 H 812 C 780 298 770 277 770 250 V 213 C 770 161 708 118 639 118 H 319 C 262 118 214 161 214 213 V 250 C 214 277 204 298 172 298 H 0",
    },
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
    length: 30,
    height: 12,
    summary: 'For 5" diesel exhaust, with a full 5" high-flow valve. A switch in the cab opens and closes it.',
    features: features(5),
    specs: [["Valve size", '5" high-flow internal valve'], ...sharedSpecs(5, 30, 12)],
    inBox: inBox(5),
    fitment:
      "Fits most 5\" diesel exhaust setups. It fits in most 30\" muffler sections; if yours is a different length, the pipe has to be cut to fit. If you're unsure about fitment for your truck, message us before ordering.",
    photos: [
      { src: fiveKit, alt: '5" kit: muffler, two band clamps, wiring harness with switch' },
      { src: fiveSide, alt: '5" Variable Muffler, side profile' },
      { src: fiveAngle, alt: '5" Variable Muffler, three-quarter view' },
      { src: fiveActuator, alt: 'Electric valve actuator and the 5" slip-fit end' },
      { src: fiveBack, alt: '5" Variable Muffler, back side' },
      { src: fiveWeld, alt: 'TIG weld where the loop meets the main pipe' },
      { src: fiveValveBand, alt: 'Welded valve housing on the main pipe' },
      { src: fiveClamps, alt: 'Two 5" band clamps' },
      { src: fiveHarness, alt: 'Braided wiring harness with the illuminated switch' },
      { src: fiveSwitch, alt: 'The illuminated 12V switch' },
      { src: fiveBox, alt: 'The muffler in its foam-lined shipping box' },
    ],
    cutout: {
      src: cut5,
      alt: '5" Variable Muffler, side profile, with the actuator on the main pipe',
      note: "Simplified drawing.",
      viewW: 958,
      pipeY: 300,
      valveX: 648,
      valveR: 34,
      flow: "left",
      loop: "M 958 300 H 802 C 770 300 760 279 760 252 V 208 C 760 155 702 110 636 110 H 322 C 262 110 208 155 208 208 V 252 C 208 279 198 300 166 300 H 0",
    },
  },
];

/** Made and photographed, but not on the store yet. No price or fitment here until HMD gives them. */
export const upcoming: (Photo & { id: string; name: string; note: string })[] = [
  { id: "vband-4", name: '4" V-band Muffler', note: 'V-band ends and clamps instead of slip-fit. 11" tall.', src: vband4, alt: '4" Variable Muffler with V-band ends' },
  { id: "vband-5", name: '5" V-band Muffler', note: 'V-band ends and clamps instead of slip-fit. 12" tall.', src: vband5, alt: '5" Variable Muffler with V-band ends' },
  { id: "horn", name: "Intake Horn Kit", note: "Horn, plate, gaskets and hardware.", src: horn, alt: "Intake horn with the HMD logo engraved on it" },
];

/** Smallest first. */
export const bySize = [...products].sort((a, b) => a.size - b.size);

export function findProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
