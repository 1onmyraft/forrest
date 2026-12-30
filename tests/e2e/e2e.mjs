// Browser walk-through against the production build.
// Needs `npm run build && npm run preview -- --port 4330` running. CHROME_PATH points at any Chrome/Chromium.
// External requests (Shopify, YouTube) are blocked: nothing here touches the live store.
import puppeteer from "puppeteer-core";
import assert from "node:assert/strict";

const exe = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.env.BASE ?? "http://127.0.0.1:4330";
// Real visitors get no autoplay, so sound must work from the press alone.
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ["--autoplay-policy=user-gesture-required"] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const step = (name) => console.log("✓", name);
const errors = [];
const blocked = [];

async function newPage({ width = 1280, blockStorage = false, reducedMotion = false } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 860 });
  await page.setRequestInterception(true);
  page.on("request", (r) => (r.url().startsWith(BASE) || r.url().startsWith("data:") ? r.continue() : (blocked.push(r.url()), r.abort())));
  page.on("pageerror", (e) => errors.push(e.message));
  // The email popup has its own test below; every other visitor here has already signed up.
  if (!blockStorage) await page.evaluateOnNewDocument(() => { try { localStorage.setItem("hmd-signed-up", "1"); } catch {} });
  if (blockStorage) {
    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(window, "localStorage", { get() { throw new DOMException("blocked", "SecurityError"); } });
    });
  }
  if (reducedMotion) await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  return page;
}
const mode = (page) => page.$eval("html", (h) => h.dataset.mode);
const checked = (page, sel) => page.$eval(sel, (b) => b.getAttribute("aria-checked"));

// Nothing may move under a finger: the switch stays put when pressed, at every phone width and on product pages.
const settle = () => sleep(650);
for (const [w, path, sel] of [[320, "/", "#hero-switch"], [360, "/", "#hero-switch"], [390, "/", "#hero-switch"], [430, "/", "#hero-switch"], [768, "/", "#hero-switch"], [1280, "/", "#hero-switch"], [1280, "/products/new-4-variable-muffler", ".hero-side .vswitch"], [390, "/products/new-5-variable-muffler", ".hero-side .vswitch"]]) {
  const p = await newPage({ width: w });
  const res = await p.goto(BASE + path, { waitUntil: "networkidle0" });
  await p.waitForSelector(sel, { timeout: 5000 }).catch(() => assert.fail(`${path} at ${w}: no ${sel}; got ${res?.status()} ${p.url()}`));
  await p.$eval(sel, (e) => e.scrollIntoView({ block: "center" }));
  await settle(); // Let lazy photos above it load first.
  const top = () => p.$eval(sel, (e) => Math.round(e.getBoundingClientRect().top));
  const before = await top();
  await p.click(sel);
  await settle();
  const after = await top();
  assert.ok(Math.abs(before - after) <= 2, `${path} at ${w}: switch moved ${after - before}px`);
  await p.evaluate(() => localStorage.clear());
  await p.close();
}
step("the switch stays put when pressed, 320 to 1280px");

// 1. The switch: default closed, flips the whole page, every switch stays in sync, state persists.
let page = await newPage();
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
assert.equal(await mode(page), "closed");
assert.equal(await checked(page, "#hero-switch"), "false");
const look = () => page.evaluate(() => { const c = (q) => getComputedStyle(document.querySelector(q)); return { loud: c(".line-loud").color, quiet: c(".line-quiet").color, font: [c(".hero-title").font, c(".hero-title").fontStretch, c(".section-title").fontStretch].join(), height: document.querySelector(".hero-title").offsetHeight }; });
const shut = await look();
// The valve, the exhaust and the colors must move together, not snap: catch them all part-way.
const midway = await page.evaluate(async () => {
  const read = () => { const c = (q) => getComputedStyle(document.querySelector(q)); return { plate: c(".valve-plate").transform, route: c(".route-loop").opacity, bg: c("body").backgroundColor, headline: c(".line-loud").color }; };
  const seen = [];
  document.querySelector("#hero-switch").click();
  const t = performance.now();
  while (performance.now() - t < 600) { await new Promise(requestAnimationFrame); seen.push(read()); }
  return Object.fromEntries(["plate", "route", "bg", "headline"].map((k) => [k, new Set(seen.map((x) => x[k])).size]));
});
for (const [what, steps] of Object.entries(midway)) assert.ok(steps > 4, `${what} snapped: ${steps} steps`);
assert.equal(await mode(page), "open");
assert.equal(await checked(page, "#hero-switch"), "true");
assert.equal(await page.$(".site-header [data-valve-switch]"), null, "no switch in the header");
await sleep(600);
const wide = await look();
assert.deepEqual([wide.loud, wide.quiet === shut.quiet, wide.font, wide.height], ["rgb(255, 91, 31)", false, shut.font, shut.height], "only the headline's colors change");
assert.equal(await page.$eval(".vdemo .route-straight", (e) => getComputedStyle(e).opacity), "1");
assert.equal(await page.$eval(".vdemo .route-loop", (e) => getComputedStyle(e).opacity), "0");
step("hero switch opens the valve: plate, exhaust and colors move together, and the type stays put");

await page.reload({ waitUntil: "networkidle0" });
assert.equal(await mode(page), "open");
await page.goto(BASE + "/products/new-4-variable-muffler", { waitUntil: "networkidle0" });
assert.equal(await mode(page), "open");
assert.equal(await checked(page, ".vswitch"), "true");
await page.click("[data-valve-tap]");
assert.equal(await mode(page), "closed");
assert.equal(await checked(page, ".vswitch"), "false");
step("state persists across reloads and pages; pressing the valve in the photo closes it and the switch follows");

await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await page.focus("#hero-switch");
await page.keyboard.press("Space");
assert.equal(await mode(page), "open");
await page.keyboard.press("Enter");
assert.equal(await mode(page), "closed");
step("keyboard: Space and Enter flip the switch");

// 2. The switch plays the matching recording, one at a time, and the sound button mutes it for good.
const playing = (page) => page.$$eval("audio", (a) => a.filter((x) => !x.paused).map((x) => x.dataset.valveSound));
const waitPlaying = (page, name) => page.waitForFunction((n) => [...document.querySelectorAll("audio")].some((a) => a.dataset.valveSound === n && !a.paused && a.currentTime > 0), { timeout: 5000 }, name);
await page.click("[data-valve-tap]");
await waitPlaying(page, "open");
await page.click("#hero-switch");
await waitPlaying(page, "closed");
assert.deepEqual(await playing(page), ["closed"]);
await page.click(".vswitch-wrap [data-sound-toggle]");
assert.deepEqual(await playing(page), []);
await page.reload({ waitUntil: "networkidle0" });
await page.click("#hero-switch");
await sleep(400);
assert.equal(await mode(page), "open");
assert.deepEqual(await playing(page), []);
assert.equal(await page.$eval(".vswitch-wrap [data-sound-toggle]", (b) => b.innerText.trim()), "Sound off");
await page.click(".vswitch-wrap [data-sound-toggle]");
await page.click("#hero-switch");
step("switch plays the real open and closed recordings; mute sticks across reloads");

// 3. Product: quantity bounds, then the checkout step with the store's terms.
await page.goto(BASE + "/products/new-5-variable-muffler", { waitUntil: "networkidle0" });
assert.equal(await page.$("a[href*='/cart/']"), null, "no link may skip the terms");
assert.equal(await page.$eval('[data-step="-1"]', (b) => b.disabled), true);
for (let i = 0; i < 5; i++) await page.click('[data-step="1"]');
assert.equal(await page.$eval("[data-qty]", (e) => e.textContent), "4");
assert.equal(await page.$eval('[data-step="1"]', (b) => b.disabled), true);
await page.click('[data-step="-1"]');
assert.match(await page.$eval("[data-checkout]", (a) => a.textContent), /Buy 3 now/);
assert.equal(await page.evaluate(() => document.querySelector("[data-terms]").checkVisibility()), false, "terms stay hidden until checkout");
await page.click("[data-checkout]");
assert.equal(await page.$eval("[data-line-total]", (e) => e.textContent), "$2,097.00");
assert.equal(
  await page.$eval(".checkout-terms", (e) => e.textContent.replace(/\s+/g, " ").trim()),
  "I have read and agree to the Terms of Service and Return & Refund Policy.",
);
assert.match(await page.$eval(".checkout", (e) => e.textContent), /sold for off-highway, closed-course and competition use only\. They are not intended for use on vehicles operated on public roads\./);
assert.equal(await page.$$eval(".checkout input[type=checkbox]", (b) => b.length === 1 && !b[0].checked && b[0].required), true);
for (const a of await page.$$eval(".checkout-terms a", (as) => as.map((x) => x.pathname))) assert.match(a, /\/policies\/(terms-of-service|refund-policy)$/);
blocked.length = 0;
await page.click(".checkout button[type=submit]");
await sleep(300);
assert.deepEqual(blocked.filter((u) => u.includes("/cart/")), [], "unticked terms must not open Shopify");
await page.keyboard.press("Escape");
assert.equal(await page.$eval(".checkout", (d) => d.open), false);
await page.click("[data-checkout]");
await page.click("[data-terms]");
await page.click(".checkout button[type=submit]");
await sleep(500);
const sent = blocked.filter((u) => u.includes("/cart/")).map((u) => new URL(u));
assert.equal(sent.length, 1);
assert.equal(sent[0].origin + sent[0].pathname, "https://www.hmdperformance.com/cart/44283445280810:3");
assert.match(sent[0].searchParams.get("attributes[Policies agreed]"), /^\d{4}-\d\d-\d\d: Terms of Service and Return & Refund Policy \(last updated December 25, 2026\)$/);
step("checkout: quantity 1–4, exact checkbox, blocked until ticked, then Shopify with the right cart and the agreement saved");

await page.goto(BASE + "/products/new-5-variable-muffler", { waitUntil: "networkidle0" });
const jsonld = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => JSON.parse(x.textContent)));
const product = jsonld.find((j) => j["@type"] === "Product");
assert.equal(product.offers.price, "699.00");
assert.equal(product.offers.availability, "https://schema.org/InStock");
step("product structured data matches the catalog");

// 4. Trucks: nothing downloads until pressed, a clip stops at its cut, and starting another stops the first.
await page.goto(BASE + "/pages/hear-it", { waitUntil: "networkidle0" });
assert.equal(await page.$("video"), null);
const cards = await page.$$(".truck-wall [data-truck]");
for (const card of cards) {
  for (const button of await card.$$(".truck-controls button")) {
    await button.click();
    const { start, end } = await button.evaluate((b) => ({ start: +b.dataset.start, end: +b.dataset.end }));
    await page.waitForFunction((c) => { const v = c.querySelector("video"); return v && !v.paused && v.videoWidth > 0 && c.dataset.playing; }, { timeout: 8000 }, card);
    const v = await card.$eval("video", (v) => ({ t: v.currentTime, d: v.duration }));
    assert.ok(v.t >= start - 0.1 && v.t < end && end <= v.d + 0.05, `clip ${start}-${end} at ${v.t} of ${v.d}`);
    assert.equal((await page.$$("[data-playing]")).length, 1);
  }
}
const short = await page.$('[data-src$="longhorn.mp4"] [data-valve="closed"]');
await short.click();
await sleep(2200);
assert.equal((await page.$$("[data-playing]")).length, 1, "short clips repeat");
await sleep(6500);
assert.equal((await page.$$("[data-playing]")).length, 0);
await page.click('[data-filter="duramax"]');
assert.equal((await page.$$(".truck-wall [data-truck]:not([hidden])")).length, 1);
await page.goto(BASE + "/products/new-4-variable-muffler", { waitUntil: "networkidle0" });
assert.equal(await page.$eval('[data-pick="duramax"]', (b) => b.getAttribute("aria-pressed")), "true");
assert.equal(await page.$eval('[data-for="duramax"]', (d) => d.hidden), false);
for (const path of ["/", "/collections/all", "/products/new-5-variable-muffler"]) {
  await page.goto(BASE + path, { waitUntil: "networkidle0" });
  for (const id of ["cummins", "powerstroke", "duramax"]) {
    await page.click(`button[data-pick="${id}"]`);
    await page.click(`[data-for="${id}"] .truck-controls button`);
    await page.waitForFunction((i) => document.querySelector(`[data-for="${i}"] [data-truck]`)?.dataset.playing, { timeout: 8000 }, id);
    assert.equal(await page.$eval(`[data-for="${id}"]`, (d) => d.hidden), false, `${path} ${id} card stays after pressing play`);
  }
}
await page.goto(BASE + "/pages/hear-it", { waitUntil: "networkidle0" });
assert.equal(await page.$eval('[data-filter="duramax"]', (b) => b.getAttribute("aria-pressed")), "true");
step(`${cards.length} trucks play the right cut, one at a time; the engine choice carries to product pages`);

// 5. Stock emails: first name and email only, tagged by product and engine.
await page.goto(BASE + "/products/new-4-variable-muffler#notify", { waitUntil: "networkidle0" });
assert.equal(await page.$eval("#notify", (d) => d.open), true);
assert.deepEqual(await page.$$eval("#notify input:not([type=hidden])", (i) => i.map((x) => x.name)), ["contact[first_name]", "contact[email]"]);
await page.$eval("#notify form", (f) => f.addEventListener("submit", (e) => e.preventDefault()));
await page.type("#notify-4-name", "Test");
await page.type("#notify-4-email", "test@example.com");
await page.click("#notify button[type=submit]");
assert.equal(await page.$eval("#notify [data-tags]", (i) => i.value), "newsletter, new-parts-4in, engine-duramax");
step("stock email asks for first name and email, tagged with product and engine");

await page.goto(BASE + "/pages/installation", { waitUntil: "networkidle0" });
assert.equal(await page.$("iframe"), null);
await page.click("[data-youtube] button");
assert.match(await page.$eval("[data-youtube] iframe", (f) => f.src), /^https:\/\/www\.youtube-nocookie\.com\/embed\/hm-bLks5KKE\?/);
step("YouTube loads only after a click");
await page.close();

// 6. Product photos open full screen: zoom on the spot pressed, next and previous, Escape returns to the page.
page = await newPage();
await page.goto(BASE + "/products/new-4-variable-muffler", { waitUntil: "networkidle0" });
const photos = await page.$$eval("[data-zoom]", (b) => b.length);
await page.click(".gallery li:nth-child(2) button");
assert.equal(await page.$eval("[data-count]", (e) => e.textContent), `2 of ${photos}`);
const imgWidth = () => page.$eval(".zoom img", (i) => i.getBoundingClientRect().width);
await sleep(300);
const fit = await imgWidth();
await page.mouse.click(900, 400);
assert.ok((await imgWidth()) > fit * 2, "a click zooms in");
const scrolled = () => page.$eval("[data-stage]", (e) => e.scrollLeft);
const from = await scrolled();
await page.mouse.move(900, 400);
await page.mouse.down();
await page.mouse.move(700, 400, { steps: 4 });
await page.mouse.up();
assert.ok((await scrolled()) > from + 150, "dragging moves a zoomed photo");
assert.ok((await imgWidth()) > fit * 2, "dragging doesn't zoom out");
await page.click("[data-in]");
assert.ok(Math.abs((await imgWidth()) - fit) < 2);
await page.keyboard.press("ArrowRight");
assert.equal(await page.$eval("[data-count]", (e) => e.textContent), `3 of ${photos}`);
await page.click('[data-go="-1"]');
await page.keyboard.press("Escape");
assert.equal(await page.$eval(".zoom", (d) => d.open), false);
assert.equal(await page.evaluate(() => [...document.querySelectorAll("[data-zoom]")].indexOf(document.activeElement)), 1);
await page.close();
step(`${photos} product photos open full screen, zoom where pressed, drag, and step with arrows`);

// 7. The email popup: only after scrolling through two pages, once per visit, again on the next visit, never after signing up.
const ctx = await browser.createBrowserContext();
page = await ctx.newPage();
await page.setViewport({ width: 390, height: 844 });
const popupOpen = () => page.$eval("[data-popup]", (d) => d.open);
const readPage = async (path) => {
  await page.goto(BASE + path, { waitUntil: "load" });
  await page.evaluate(() => scrollTo({ top: 1600, behavior: "instant" }));
  await sleep(500);
};
await page.goto(BASE + "/", { waitUntil: "load" });
await sleep(1500);
assert.equal(await popupOpen(), false, "never on arrival");
await readPage("/");
await readPage("/");
assert.equal(await popupOpen(), false, "the same page twice is one page");
await page.goto(BASE + "/pages/hear-it", { waitUntil: "load" });
await sleep(800);
assert.equal(await popupOpen(), false, "not before the second page is scrolled");
await readPage("/pages/hear-it");
assert.equal(await popupOpen(), true);
assert.deepEqual(await page.$$eval("[data-popup] input:not([type=hidden])", (i) => i.map((x) => x.name)), ["contact[first_name]", "contact[email]"]);
await page.click(".popup-no");
assert.equal(await popupOpen(), false);
await readPage("/collections/all");
assert.equal(await popupOpen(), false, "once per visit");
const nextVisit = () => page.evaluate(() => { const v = JSON.parse(localStorage.getItem("hmd-visit")); localStorage.setItem("hmd-visit", JSON.stringify({ ...v, last: Date.now() - 31 * 60e3 })); });
await nextVisit();
await readPage("/");
assert.equal(await popupOpen(), false);
await readPage("/collections/all");
assert.equal(await popupOpen(), true, "again on the next visit");
await page.$eval("[data-popup] form", (f) => f.addEventListener("submit", (e) => e.preventDefault()));
await page.type("[data-popup] [name='contact[first_name]']", "Test");
await page.type("[data-popup] [name='contact[email]']", "test@example.com");
await page.click("[data-popup] button[type=submit]");
await nextVisit();
await readPage("/");
await readPage("/collections/all");
await readPage("/pages/hear-it");
assert.equal(await popupOpen(), false, "never after signing up");
await ctx.close();
step("email popup: after two scrolled pages, once per visit, back next visit, gone for good after signing up");

// 8. Phones: no horizontal overflow at 320 or 390 in either mode; menu opens and Escape closes it.
for (const width of [320, 360, 390]) {
  page = await newPage({ width });
  for (const m of ["closed", "open"]) {
    await page.goto(BASE + "/", { waitUntil: "networkidle0" });
    await page.evaluate((v) => localStorage.setItem("hmd-valve", v), m);
    for (const path of ["/", "/collections/all", "/pages/hear-it", "/products/new-4-variable-muffler", "/products/new-5-variable-muffler", "/pages/installation", "/pages/about-us", "/pages/faq", "/pages/contact", "/pages/warranty", "/pages/data-sharing-opt-out", "/policies/terms-of-service", "/policies/privacy-policy", "/policies/refund-policy", "/policies/shipping-policy", "/policies/contact-information", "/404"]) {
      await page.goto(BASE + path, { waitUntil: "networkidle0" });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.equal(overflow, 0, `${path} (${m}) overflows by ${overflow}px at ${width}`);
    }
  }
  await page.evaluate(() => localStorage.setItem("hmd-valve", "closed"));
  if (width === 390) break;
  await page.close();
}
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await page.click(".menu summary");
assert.equal(await page.$eval(".menu", (d) => d.open), true);
await page.keyboard.press("Escape");
assert.equal(await page.$eval(".menu", (d) => d.open), false);
step("320, 360 and 390px: no overflow on any page in either mode; menu opens and closes with Escape");
await page.close();

// Phones: the buy bar shows only while the real button is above the screen, and opens the same checkout step.
page = await newPage({ width: 390 });
await page.goto(BASE + "/products/new-4-variable-muffler", { waitUntil: "networkidle0" });
const bar = () => page.$eval("[data-buybar]", (b) => b.checkVisibility());
assert.equal(await bar(), false);
await page.evaluate(() => scrollTo(0, 2000));
await sleep(200);
assert.equal(await bar(), true);
assert.match(await page.$eval("[data-buybar] p", (p) => p.textContent), /\$499\.99/);
await page.click("[data-buybar-go]");
assert.equal(await page.$eval(".checkout", (d) => d.open), true);
await page.keyboard.press("Escape");
await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
await sleep(200);
assert.equal(await bar(), false);
step("phone buy bar appears after the button scrolls away, opens checkout, and clears the footer");

// Product details fold on phones, and the size buttons switch products.
assert.equal(await page.$$eval("[data-fold]", (d) => d.length === 5 && d.every((x) => !x.open)), true);
await page.click(".size-pick a:not([aria-current])");
await page.waitForFunction(() => location.pathname.includes("new-5-variable-muffler"));
assert.equal(await page.$eval(".size-pick [aria-current]", (a) => a.textContent.trim().slice(0, 2)), '5"');
// Phones: the valve itself is a comfortable target (44px or more) on every drawing.
for (const path of ["/", "/products/new-4-variable-muffler", "/products/new-5-variable-muffler"]) {
  await page.goto(BASE + path, { waitUntil: "networkidle0" });
  const size = await page.$eval(".valve-hit", (e) => e.getBoundingClientRect().width);
  assert.ok(size >= 44, `${path}: valve target is ${size}px`);
}
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
assert.equal(await page.$eval(".header-cta", (a) => a.checkVisibility()), true, "the buy button is in the phone header");
step("phone: folding details, size buttons, valve target 44px+, buy button in the header");

// The exhaust always enters at the valve's end of the muffler, and the phone's browser bar follows the page color.
for (const path of ["/", "/products/new-4-variable-muffler", "/products/new-5-variable-muffler"]) {
  await page.goto(BASE + path, { waitUntil: "networkidle0" });
  const { start, end, valve } = await page.$eval(".route-straight .route-flow", (p) => {
    const valve = +/translate\(([\d.]+)/.exec(document.querySelector(".valve-mark").getAttribute("transform"))[1];
    return { start: p.getPointAtLength(0).x, end: p.getPointAtLength(p.getTotalLength()).x, valve };
  });
  assert.ok(Math.abs(valve - start) < Math.abs(valve - end), `${path}: flow must enter at the valve end`);
}
assert.equal(await page.$eval('meta[name="theme-color"]', (m) => m.content), await page.$eval("html", (h) => getComputedStyle(h).getPropertyValue("--bg").trim()));
step("exhaust flows in at the valve end on every drawing");


// HMD's rule: no California or road-legality wording outside the policies' own sentences.
for (const path of ["/", "/collections/all", "/products/new-4-variable-muffler", "/pages/installation", "/pages/faq", "/pages/about-us", "/pages/contact"]) {
  await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
  const text = await page.$eval("body", (b) => b.textContent);
  assert.doesNotMatch(text, /pre-?order/i, path);
  assert.doesNotMatch(text, /street.legal|legal (for|on|in) |emissions|smog|CARB\b/i, path);
}
// The old muffler's numbers are gone for good.
for (const path of ["/", "/collections/all", "/products/new-4-variable-muffler", "/products/new-5-variable-muffler", "/pages/hear-it"]) {
  await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
  const text = await page.$eval("body", (b) => b.textContent);
  assert.doesNotMatch(text, /14"|25"|to scale|shorter end|River truck|White Ram 6\.7|Fourth-gen Ram/i, path);
  if (path.includes("/products/")) assert.match(text, path.includes("4-variable") ? /30 × 11"/ : /30 × 12"/, path);
}
step("no pre-order, road-legality or emissions wording outside the policies");
await page.close();

// 9. Storage blocked: the switch still works, no errors.
page = await newPage({ blockStorage: true });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await page.click("#hero-switch");
assert.equal(await mode(page), "open");
step("blocked storage: switch still works");
await page.close();

// 10. Reduced motion: flow stops, state still changes.
page = await newPage({ reducedMotion: true });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
assert.equal(await page.$eval(".route-flow", (e) => getComputedStyle(e).animationName), "none");
await page.click("#hero-switch");
assert.equal(await mode(page), "open");
step("reduced motion: no flow animation, switch still changes state");

// 11. Every internal link resolves; unknown URLs 404.
// Absolute URLs, so links that already carry a base path (/forrest/...) aren't prefixed twice.
const paths = new Set([BASE + "/"]);
const seen = new Set();
const broken = [];
while (paths.size) {
  const [p] = paths;
  paths.delete(p);
  seen.add(p);
  const res = await page.goto(p, { waitUntil: "domcontentloaded" });
  if (!res || res.status() >= 400) broken.push(`${new URL(p).pathname} ${res?.status()}`);
  const links = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.href.split("#")[0]));
  for (const l of links) if (l && !seen.has(l)) paths.add(l);
}
assert.deepEqual(broken, []);
const missing = await page.goto(BASE + "/no-such-page", { waitUntil: "domcontentloaded" });
assert.equal(missing.status(), 404);
step(`${seen.size} internal pages resolve; unknown URL returns 404`);

await browser.close();
assert.deepEqual(errors, [], "page errors");
step("no page errors");
