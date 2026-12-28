// Serves nothing itself: needs `PORT=4331 node tests/e2e/csp-serve.mjs dist` running.
// Loads every page in both valve modes under the production CSP, flips the switch, plays a truck clip and the YouTube embed,
// and reports any Content-Security-Policy violation. External requests are blocked except the embeds' frames.
import puppeteer from "puppeteer-core";
const exe = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = "http://127.0.0.1:" + (process.env.PORT ?? 4331);
const browser = await puppeteer.launch({ executablePath: exe, headless: true });
const page = await browser.newPage();
const violations = [];
await page.evaluateOnNewDocument(() => document.addEventListener("securitypolicyviolation", (e) => console.log("CSP", e.violatedDirective, e.blockedURI, e.sample)));
page.on("console", (m) => m.text().startsWith("CSP") && violations.push(page.url() + " " + m.text()));
const paths = ["/", "/collections/all", "/pages/hear-it", "/products/new-4-variable-muffler", "/products/new-5-variable-muffler", "/pages/installation", "/pages/about-us", "/pages/contact", "/pages/faq", "/pages/warranty", "/pages/data-sharing-opt-out", "/policies/terms-of-service", "/policies/privacy-policy", "/policies/refund-policy", "/policies/shipping-policy", "/policies/contact-information", "/nope"];
for (const mode of ["closed", "open"]) {
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await page.evaluate((m) => localStorage.setItem("hmd-valve", m), mode);
  for (const p of paths) await page.goto(BASE + p, { waitUntil: "networkidle0" });
}
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
const before = await page.$eval("html", (h) => h.dataset.mode);
await page.click("#hero-switch");
const after = await page.$eval("html", (h) => h.dataset.mode);
const sound = await page
  .waitForFunction(() => [...document.querySelectorAll("audio")].some((x) => x.currentTime > 0 && !x.error), { timeout: 8000 })
  .then(() => true, () => false);
await page.click("[data-truck] button");
await page.waitForFunction(() => document.querySelector("video")?.videoWidth > 0, { timeout: 8000 });
await page.goto(BASE + "/pages/installation", { waitUntil: "networkidle0" });
await page.click("[data-youtube] button");
await new Promise((r) => setTimeout(r, 1500));
console.log(`switch under CSP: ${before} -> ${after}, sound played: ${sound}`);
console.log(violations.length ? violations.join("\n") : `✓ no CSP violations on ${paths.length} pages × 2 modes, switch sound, truck clips and YouTube`);
await browser.close();
