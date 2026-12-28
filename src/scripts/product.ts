// Product pages: folding details, the photo strip, quantity, the checkout step and the phone buy bar.
import { checkoutHref, MAX_QTY } from "../lib/checkout";

// Details fold away on phones and stand open on wider screens.
if (matchMedia("(min-width: 901px)").matches) for (const d of document.querySelectorAll<HTMLDetailsElement>("[data-fold]")) d.open = true;

// The bar under the photo strip shows which photo you're on.
const strip = document.querySelector<HTMLElement>(".gallery");
const marks = [...document.querySelectorAll<HTMLElement>("[data-gallery-bar] i")];
strip?.addEventListener(
  "scroll",
  () => {
    const at = Math.round((strip.scrollLeft / (strip.scrollWidth - strip.clientWidth)) * (marks.length - 1));
    marks.forEach((m, i) => m.toggleAttribute("data-on", i === at));
  },
  { passive: true },
);

const box = document.querySelector<HTMLElement>("[data-buy]");
const buy = box?.querySelector<HTMLButtonElement>("[data-checkout]");
if (box && buy && box.dataset.domain) {
  const out = box.querySelector<HTMLOutputElement>("[data-qty]")!;
  const [minus, plus] = box.querySelectorAll<HTMLButtonElement>("[data-step]");
  const shop = { provider: "shopify" as const, storeDomain: box.dataset.domain };
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  const max = Number(box.dataset.limit) || MAX_QTY;
  let price = Number(box.dataset.price);
  let qty = 1;
  const render = () => {
    out.textContent = String(qty);
    minus.disabled = qty <= 1;
    plus.disabled = qty >= max;
    document.querySelector("[data-bar-price]")!.textContent = qty > 1 ? `${qty} for ${money.format((price * qty) / 100)}` : money.format(price / 100);
    document.querySelector<HTMLElement>("[data-max]")!.hidden = qty < max;
    buy.textContent = qty > 1 ? `Buy ${qty} now` : "Buy now";
  };
  for (const b of [minus, plus]) {
    b.addEventListener("click", () => {
      qty = Math.min(Math.max(qty + Number(b.dataset.step), 1), max);
      render();
    });
  }

  // Products with more than one version have a menu; the choice sets what gets bought and the price shown.
  document.querySelector<HTMLSelectElement>("[data-versions]")?.addEventListener("change", (e) => {
    const o = (e.target as HTMLSelectElement).selectedOptions[0];
    box.dataset.variant = o.value;
    price = Number(o.dataset.price);
    document.querySelector("[data-price-now]")!.textContent = money.format(price / 100);
    render();
  });

  // Buy now opens the checkout step; Shopify opens only once the terms are ticked.
  const dialog = document.querySelector<HTMLDialogElement>("[data-checkout-dialog]")!;
  buy.addEventListener("click", () => {
    dialog.querySelector("[data-line-qty]")!.textContent = String(qty);
    dialog.querySelector("[data-line-total]")!.textContent = money.format((price * qty) / 100);
    dialog.showModal();
  });
  dialog.querySelector("[data-checkout-close]")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());
  dialog.querySelector("form")!.addEventListener("submit", (e) => {
    e.preventDefault(); // Only fires when the required checkbox is ticked.
    const policies = dialog.querySelector("form")!.dataset.policies;
    location.href = checkoutHref({ shopifyVariantId: box.dataset.variant! }, qty, shop, `${new Date().toISOString().slice(0, 10)}: Terms of Service and Return & Refund Policy (last updated ${policies})`)!;
  });

  // Phones: a slim bar stands in whenever the real button is off screen, and steps aside for the footer.
  const bar = document.querySelector<HTMLElement>("[data-buybar]")!;
  bar.querySelector("[data-buybar-go]")!.addEventListener("click", () => buy.click());
  const place = () => {
    const r = box.getBoundingClientRect();
    const past = r.bottom < 0 || r.bottom > innerHeight;
    const footer = document.querySelector(".site-footer")!.getBoundingClientRect().top < innerHeight;
    bar.hidden = !past || footer;
  };
  addEventListener("scroll", place, { passive: true });
  place();
}
