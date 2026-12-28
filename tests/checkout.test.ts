import { test } from "node:test";
import assert from "node:assert/strict";
import { checkoutHref } from "../src/lib/checkout";

const item = { shopifyVariantId: "44283445280810" };
const shop = { provider: "shopify", storeDomain: "www.hmdperformance.com" } as const;

test("builds a Shopify cart permalink with the quantity", () => {
  assert.equal(checkoutHref(item, 2, shop), "https://www.hmdperformance.com/cart/44283445280810:2");
});

test("clamps quantity to 1..4 and ignores fractions and junk", () => {
  assert.equal(checkoutHref(item, 0, shop), "https://www.hmdperformance.com/cart/44283445280810:1");
  assert.equal(checkoutHref(item, 99, shop), "https://www.hmdperformance.com/cart/44283445280810:4");
  assert.equal(checkoutHref(item, 2.9, shop), "https://www.hmdperformance.com/cart/44283445280810:2");
  assert.equal(checkoutHref(item, Number.NaN, shop), "https://www.hmdperformance.com/cart/44283445280810:1");
});

test("saves the buyer's agreement on the order", () => {
  const url = new URL(checkoutHref(item, 1, shop, "2026-12-27: Terms & Refunds")!);
  assert.equal(url.pathname, "/cart/44283445280810:1");
  assert.equal(url.searchParams.get("attributes[Policies agreed]"), "2026-12-27: Terms & Refunds");
});

test("returns null when checkout is off", () => {
  assert.equal(checkoutHref(item, 1, { provider: "none" }), null);
});
