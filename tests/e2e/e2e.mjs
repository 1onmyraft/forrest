// Browser walk-through against the production build.
// Needs `npm run build && npm run preview -- --port 4330` running. CHROME_PATH points at any Chrome/Chromium.
// External requests (Shopify, YouTube, TikTok) are blocked: nothing here touches the live store.
import puppeteer from "puppeteer-core";
import assert from "node:assert/strict";

const exe = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.env.BASE ?? "http://127.0.0.1:4330";
const browser = await puppeteer.launch({ executablePath: exe, headless: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const step = (name) => console.log("✓", name);
const errors = [];

async function newPage({ width = 1280, blockStorage = false, reducedMotion = false } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 860 });
  await page.setRequestInterception(true);
  page.on("request", (r) => (r.url().startsWith(BASE) || r.url().startsWith("data:") ? r.continue() : r.abort()));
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
assert.equal(await page.$eval(".hero-title .line-loud", (e) => getComputedStyle(e).fontStretch), "125%");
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

// 2. Product: quantity bounds and the Shopify cart permalink.
await page.goto(BASE + "/products/new-5-variable-muffler", { waitUntil: "networkidle0" });
const href = () => page.$eval("[data-checkout]", (a) => a.href);
assert.equal(await href(), "https://www.hmdperformance.com/cart/44283445280810:1");
assert.equal(await page.$eval('[data-step="-1"]', (b) => b.disabled), true);
for (let i = 0; i < 5; i++) await page.click('[data-step="1"]');
assert.equal(await page.$eval("[data-qty]", (e) => e.textContent), "4");
assert.equal(await page.$eval('[data-step="1"]', (b) => b.disabled), true);
assert.equal(await href(), "https://www.hmdperformance.com/cart/44283445280810:4");
assert.match(await page.$eval("[data-checkout]", (a) => a.textContent), /Pre-order 4 now/);
await page.click('[data-step="-1"]');
assert.equal(await href(), "https://www.hmdperformance.com/cart/44283445280810:3");
step("quantity stays 1–4 and the pre-order link carries it to Shopify");

const jsonld = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => JSON.parse(x.textContent)));
const product = jsonld.find((j) => j["@type"] === "Product");
assert.equal(product.offers.price, "699.00");
assert.equal(product.offers.availability, "https://schema.org/PreOrder");
step("product structured data matches the catalog");

// 3. Embeds load only on click.
assert.equal(await page.$("iframe"), null);
await page.click("[data-tiktok] button");
assert.match(await page.$eval("[data-tiktok] iframe", (f) => f.src), /^https:\/\/www\.tiktok\.com\/player\/v1\/7602662081518783775\?/);
await page.goto(BASE + "/pages/installation", { waitUntil: "networkidle0" });
await page.click("[data-youtube] button");
assert.match(await page.$eval("[data-youtube] iframe", (f) => f.src), /^https:\/\/www\.youtube-nocookie\.com\/embed\/hm-bLks5KKE\?/);
step("TikTok and YouTube load only after a click");
await page.close();

// 4. Phones: no horizontal overflow at 320 or 390 in either mode; menu opens and Escape closes it.
for (const width of [320, 390]) {
  page = await newPage({ width });
  for (const m of ["closed", "open"]) {
    await page.goto(BASE + "/", { waitUntil: "networkidle0" });
    await page.evaluate((v) => localStorage.setItem("hmd-valve", v), m);
    for (const path of ["/", "/collections/all", "/products/new-4-variable-muffler", "/products/new-5-variable-muffler", "/pages/installation", "/pages/about-us", "/pages/faq", "/pages/contact", "/404"]) {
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

// 5. Storage blocked: the switch still works, no errors.
page = await newPage({ blockStorage: true });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await page.click("#hero-switch");
assert.equal(await mode(page), "open");
step("blocked storage: switch still works");
await page.close();

// 6. Reduced motion: flow stops, state still changes.
page = await newPage({ reducedMotion: true });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
assert.equal(await page.$eval(".route-flow", (e) => getComputedStyle(e).animationName), "none");
await page.click("#hero-switch");
assert.equal(await mode(page), "open");
step("reduced motion: no flow animation, switch still changes state");

// 7. Every internal link resolves; unknown URLs 404.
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
