// Every setting the owner might change. Product facts live in src/data/catalog.ts.

export type Checkout =
  | { provider: "shopify"; storeDomain: string }
  | { provider: "none" };

export const site = {
  name: "HMD Performance",
  formerName: "HMD Fabs",
  url: "https://www.hmdperformance.com",
  description: "Variable exhaust mufflers for diesel trucks. One switch in the cab opens or closes the valve.",
  /** While true, a strip at the top says this is a redesign concept. */
  prototype: true,
  /** The valve state a first-time visitor sees. "closed" = light, quiet page; "open" = dark, loud page. */
  defaultMode: "closed" as "closed" | "open",
  /**
   * Pre-order buttons open Shopify checkout with the item filled in (a cart permalink).
   * While Shopify still serves www.hmdperformance.com, use that domain. If this site takes over the
   * root domain, switch to the store's own domain, "fjwqwh-me.myshopify.com" (or a shop. subdomain).
   */
  checkout: { provider: "shopify", storeDomain: "www.hmdperformance.com" } as Checkout,
  /** Policies stay on Shopify, where checkout shows them. */
  policyBase: "https://www.hmdperformance.com/policies",
  /** Shopify's newsletter form endpoint. Set to "" to hide the signup. */
  newsletterAction: "https://www.hmdperformance.com/contact#newsletter",
  installGuidePdf: "https://cdn.shopify.com/s/files/1/0695/5928/7850/files/HMD_Performance_Install_Guide.pdf",
  installVideoId: "hm-bLks5KKE",
  shipsTo: "the US and Canada",
  legalUse: "For off-highway, closed-course and competition use only. Not for use on vehicles operated on public roads.",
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
