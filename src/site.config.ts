// Every setting the owner might change. Product facts live in src/data/catalog.ts.

import type { Theme } from "./data/themes";

export type Checkout =
  | { provider: "shopify"; storeDomain: string }
  | { provider: "none" };

export const site = {
  name: "HMD Performance",
  formerName: "HMD Fabs",
  url: "https://www.hmdperformance.com",
  description: "Variable exhaust mufflers for diesel trucks. One switch in the cab opens or closes the valve.",
  /** While true, the footer says this is a redesign concept. */
  prototype: true,
  /** The color theme (see src/data/themes.ts). */
  theme: "shop-floor" as Theme,
  /** Shows the "Colors" button in the corner so HMD can compare the two themes. Turn off once one is chosen. */
  themePicker: true,
  /** The valve state a first-time visitor sees. "closed" = quiet page, "open" = loud page. */
  defaultMode: "closed" as "closed" | "open",
  /**
   * Pre-order buttons open Shopify checkout with the item filled in (a cart permalink).
   * While Shopify still serves www.hmdperformance.com, use that domain. If this site takes over the
   * root domain, switch to the store's own domain, "fjwqwh-me.myshopify.com" (or a shop. subdomain).
   */
  checkout: { provider: "shopify", storeDomain: "www.hmdperformance.com" } as Checkout,
  /** Where Shopify's privacy opt-out form lives once that page is published. "" shows a note in its place on the preview. */
  optOutForm: "",
  /** Shopify's newsletter form endpoint. Set to "" to hide the signup. */
  newsletterAction: "https://www.hmdperformance.com/contact#newsletter",
  installGuidePdf: "https://cdn.shopify.com/s/files/1/0695/5928/7850/files/HMD_Performance_Install_Guide.pdf",
  installVideoId: "hm-bLks5KKE",
  /** The orange bar at the top of every page. Set to "" to hide it. */
  announcement: "Pre-orders are open. Ships in 4–5 weeks.",
  /** The corner email prompt: seconds before it may appear, and days it stays quiet after showing once. */
  nudge: { minSeconds: 15, quietDays: 60 },
  shipsTo: "the US and Canada",
  /** Word for word from the Terms of Service, section 2. Shown in the footer and at checkout. */
  legalUse: "Our variable exhaust mufflers are sold for off-highway, closed-course and competition use only. They are not intended for use on vehicles operated on public roads.",
  legalEntity: "HMD Fabrications LLC",
  address: "261 Montgomery Ave, Oxnard, CA 93036",
  /** The "Last updated" date on the policies. Saved on each order with the buyer's agreement. */
  policiesUpdated: "December 25, 2026",
  contact: {
    email: "support@hmdperformance.com",
    replyTime: "within 24 hours",
  },
  social: {
    instagram: "https://www.instagram.com/hmd.performance",
    tiktok: "https://www.tiktok.com/@hmd.fabs",
    youtube: "https://www.youtube.com/@hmdfab",
  },
};
