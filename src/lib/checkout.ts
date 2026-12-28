import { site, type Checkout } from "../site.config";
import type { Product } from "../data/catalog";

/** Most units per order; batches are limited. */
export const MAX_QTY = 4;

/**
 * Where "Pre-order now" goes: Shopify checkout with this item and quantity filled in,
 * or null when checkout isn't connected. `agreed` is saved on the Shopify order as the "Policies agreed" detail.
 * https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks
 */
export function checkoutHref(product: Pick<Product, "shopifyVariantId">, qty: number, checkout: Checkout = site.checkout, agreed?: string): string | null {
  if (checkout.provider === "none") return null;
  const n = Math.min(Math.max(Math.trunc(qty) || 1, 1), MAX_QTY);
  const note = agreed ? `?attributes[${encodeURIComponent("Policies agreed")}]=${encodeURIComponent(agreed)}` : "";
  return `https://${checkout.storeDomain}/cart/${product.shopifyVariantId}:${n}${note}`;
}
