// Every setting the owner might change. Product facts live in src/data/catalog.ts.

export type Checkout =
  | { provider: "shopify"; storeDomain: string }
  | { provider: "none" };

/**
 * Where Shopify itself answers. Today that's www. If this site takes over www.hmdperformance.com, move Shopify to
 * shop.hmdperformance.com and change this one line; checkout and email signups follow it.
 */
const storeDomain = "www.hmdperformance.com";

export const site = {
  name: "HMD Performance",
  formerName: "HMD Fabs",
  url: "https://www.hmdperformance.com",
  description: "Variable exhaust mufflers for diesel trucks. One switch in the cab opens or closes the valve.",
  /** The valve state a first-time visitor sees. "closed" = quiet page, "open" = loud page. */
  defaultMode: "closed" as "closed" | "open",
  /** Buy buttons open Shopify checkout with the item filled in (a cart permalink) on `storeDomain` above. */
  checkout: { provider: "shopify", storeDomain } as Checkout,
  /** Where Shopify's privacy opt-out form lives once that page is published. "" shows a note in its place on the preview. */
  optOutForm: "",
  /** Shopify's newsletter form endpoint. Set to "" to hide the signup. */
  newsletterAction: `https://${storeDomain}/contact#newsletter`,
  installGuidePdf: "https://cdn.shopify.com/s/files/1/0695/5928/7850/files/HMD_Performance_Install_Guide.pdf",
  installVideoId: "hm-bLks5KKE",
  /** The orange bar at the top of every page. Set to "" to hide it. */
  announcement: "In stock. Ships in 2–5 business days.",
  /** The email popup opens after someone has scrolled through this many pages, once per visit. Never after they've signed up. */
  popup: { afterPages: 2 },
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
