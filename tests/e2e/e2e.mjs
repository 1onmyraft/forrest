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

// 1. The switch: default closed, flips the whole page, every switch stays in sync, state persists.
let page = await newPage();
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
assert.equal(await mode(page), "closed");
assert.equal(await checked(page, "#hero-switch"), "false");
await page.click("#hero-switch");
assert.equal(await mode(page), "open");
assert.equal(await checked(page, "#hero-switch"), "true");
assert.equal(await checked(page, ".vswitch-sm"), "true");
await sleep(600);
const stretch = (sel) => page.$eval(sel, (e) => parseFloat(getComputedStyle(e).fontStretch));
assert.ok((await stretch(".hero-title .line-loud")) > (await stretch(".hero-title .line-quiet")));
assert.equal(await page.$eval(".vdemo .route-straight", (e) => getComputedStyle(e).opacity), "1");
assert.equal(await page.$eval(".vdemo .route-loop", (e) => getComputedStyle(e).opacity), "0");
step("hero switch opens the valve, reroutes flow, widens type, syncs the header switch");

await page.reload({ waitUntil: "networkidle0" });
assert.equal(await mode(page), "open");
await page.goto(BASE + "/products/new-4-variable-muffler", { waitUntil: "networkidle0" });
assert.equal(await mode(page), "open");
await page.click(".vswitch-sm");
assert.equal(await mode(page), "closed");
step("state persists across reloads and pages; header switch closes it");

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
await page.click("#hero-switch");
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
assert.match(await page.$eval("[data-checkout]", (a) => a.textContent), /Pre-order 3 now/);
assert.equal(await page.evaluate(() => document.querySelector("[data-terms]").checkVisibility()), false, "terms stay hidden until checkout");
await page.click("[data-checkout]");
assert.equal(await page.$eval("[data-line-total]", (e) => e.textContent), "$2,097.00");
assert.equal(
  await page.$eval(".checkout-terms", (e) => e.textContent.replace(/\s+/g, " ").trim()),
  "I have read and accept the Terms of Service, including the off-road use and emissions compliance requirements.",
);
assert.match(await page.$eval(".checkout", (e) => e.textContent), /For off-highway, closed-course and competition use only\. Not for use on vehicles operated on public roads\./);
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
assert.deepEqual(blocked.filter((u) => u.includes("/cart/")), ["https://www.hmdperformance.com/cart/44283445280810:3"]);
step("checkout: quantity 1–4, verbatim terms, blocked until ticked, then Shopify with the right cart");

await page.goto(BASE + "/products/new-5-variable-muffler", { waitUntil: "networkidle0" });
const jsonld = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => JSON.parse(x.textContent)));
const product = jsonld.find((j) => j["@type"] === "Product");
assert.equal(product.offers.price, "699.00");
assert.equal(product.offers.availability, "https://schema.org/PreOrder");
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
const short = await page.$('[data-src$="denali.mp4"] [data-valve="closed"]');
await short.click();
await sleep(2200);
assert.equal((await page.$$("[data-playing]")).length, 0);
await page.click('[data-filter="duramax"]');
assert.equal((await page.$$(".truck-wall [data-truck]:not([hidden])")).length, 1);
await page.goto(BASE + "/products/new-4-variable-muffler", { waitUntil: "networkidle0" });
assert.equal(await page.$eval('[data-pick="duramax"]', (b) => b.getAttribute("aria-pressed")), "true");
assert.equal(await page.$eval('[data-for="duramax"]', (d) => d.hidden), false);
step(`${cards.length} trucks play the right cut, one at a time; the engine choice carries to product pages`);

// 5. Stock emails: first name and email only, tagged by product and engine.
await page.goto(BASE + "/products/new-4-variable-muffler#notify", { waitUntil: "networkidle0" });
assert.equal(await page.$eval("#notify", (d) => d.open), true);
assert.deepEqual(await page.$$eval("#notify input:not([type=hidden])", (i) => i.map((x) => x.name)), ["contact[first_name]", "contact[email]"]);
await page.$eval("#notify form", (f) => f.addEventListener("submit", (e) => e.preventDefault()));
await page.type("#notify-4-name", "Test");
await page.type("#notify-4-email", "test@example.com");
await page.click("#notify button[type=submit]");
assert.equal(await page.$eval("#notify [data-tags]", (i) => i.value), "newsletter, restock-4in, engine-duramax");
step("stock email asks for first name and email, tagged with product and engine");

await page.goto(BASE + "/pages/installation", { waitUntil: "networkidle0" });
assert.equal(await page.$("iframe"), null);
await page.click("[data-youtube] button");
assert.match(await page.$eval("[data-youtube] iframe", (f) => f.src), /^https:\/\/www\.youtube-nocookie\.com\/embed\/hm-bLks5KKE\?/);
step("YouTube loads only after a click");
await page.close();

// 6. The corner prompt: never on arrival, only after time and scrolling, and it stays gone once closed.
const ctx = await browser.createBrowserContext();
page = await ctx.newPage();
await page.setViewport({ width: 390, height: 844 });
const nudgeHidden = () => page.$eval("[data-nudge]", (n) => n.hidden);
await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
await page.evaluate(() => scrollTo(0, 2400));
await sleep(3000);
assert.equal(await nudgeHidden(), true);
await page.evaluate(() => scrollTo(0, 0));
await sleep(14000);
assert.equal(await nudgeHidden(), true, "time alone must not open it");
await page.evaluate(() => scrollTo(0, 2400));
await page.waitForFunction(() => !document.querySelector("[data-nudge]").hidden, { timeout: 4000 });
assert.equal(await page.evaluate(() => !!document.activeElement.closest(".nudge")), false);
await page.click("[data-nudge-close]");
assert.equal(await nudgeHidden(), true);
await page.reload({ waitUntil: "domcontentloaded" });
await page.evaluate(() => scrollTo(0, 2400));
await sleep(17000);
assert.equal(await nudgeHidden(), true);
await ctx.close();
step("corner prompt waits for 15 seconds and real scrolling, never takes focus, and stays closed");

// 7. Phones: no horizontal overflow at 320 or 390 in either mode; menu opens and Escape closes it.
for (const width of [320, 390]) {
  page = await newPage({ width });
  for (const m of ["closed", "open"]) {
    await page.goto(BASE + "/", { waitUntil: "networkidle0" });
    await page.evaluate((v) => localStorage.setItem("hmd-valve", v), m);
    for (const path of ["/", "/collections/all", "/pages/hear-it", "/products/new-4-variable-muffler", "/products/new-5-variable-muffler", "/pages/installation", "/pages/about-us", "/pages/faq", "/pages/contact", "/404"]) {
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
step("320 and 390px: no overflow on any page in either mode; menu opens and closes with Escape");
await page.close();

// 8. Storage blocked: the switch still works, no errors.
page = await newPage({ blockStorage: true });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await page.click("#hero-switch");
assert.equal(await mode(page), "open");
step("blocked storage: switch still works");
await page.close();

// 9. Reduced motion: flow stops, state still changes.
page = await newPage({ reducedMotion: true });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
assert.equal(await page.$eval(".route-flow", (e) => getComputedStyle(e).animationName), "none");
await page.click("#hero-switch");
assert.equal(await mode(page), "open");
step("reduced motion: no flow animation, switch still changes state");

// 10. Every internal link resolves; unknown URLs 404.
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
