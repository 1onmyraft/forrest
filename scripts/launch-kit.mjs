// Writes dist-launch/: the theme zip and one page with the launch steps and a copy button for every text that has to be
// pasted into Shopify. Run `npm run launch-kit`.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { markdownToHtml } from "satteri";
import "./build-theme.mjs";

const root = join(import.meta.dirname, "..");
const out = join(root, "dist-launch");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "dist-theme.zip"), join(out, "hmd-theme.zip"));
cpSync(join(root, "public/HMD-Performance-Install-Guide.pdf"), join(out, "HMD-Performance-Install-Guide.pdf"));

const policy = (slug) => markdownToHtml(readFileSync(join(root, "src/data/policies", `${slug}.md`), "utf8")).html.trim();
const faq = readFileSync(join(root, "theme/snippets/faq-default.liquid"), "utf8").replace(/\{%- comment[\s\S]*?endcomment -%\}\s*/, "").trim();
const optOutEnd = policy("data-sharing-opt-out").split("<!-- form -->")[1].trim();

const texts = [
  ["refund", "Return & Refund Policy", policy("refund-policy")],
  ["privacy", "Privacy Policy", policy("privacy-policy")],
  ["terms", "Terms of Service", policy("terms-of-service")],
  ["shipping", "Shipping Policy", policy("shipping-policy")],
  ["contact", "Contact Information", policy("contact-information")],
  ["warranty", "Warranty page", policy("warranty")],
  ["faq", "FAQ page", faq],
  ["optout", "Last line of the Your Privacy Choices page", optOutEnd],
];
const copy = (id) => `<button type="button" data-copy="${id}">Copy ${texts.find((t) => t[0] === id)[1].replace("&", "&amp;")}</button>`;

writeFileSync(
  join(out, "START HERE.html"),
  `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HMD Performance: launch steps</title>
<style>
  body { max-width: 44rem; margin: 0 auto; padding: 2.5rem 1.25rem 6rem; background: #202123; color: #f3f1ee; font: 1.0625rem/1.6 system-ui, sans-serif; }
  h1, h2 { line-height: 1.15; font-style: italic; }
  h2 { margin-top: 2.6rem; color: #ff5b1f; }
  li + li { margin-top: 0.7rem; }
  button { min-height: 2.75rem; margin: 0.25rem 0.35rem 0.25rem 0; padding: 0.5rem 1rem; border: 0; border-radius: 6px; background: #ff5b1f; color: #1a1005; font: 700 1rem system-ui, sans-serif; cursor: pointer; }
  button[data-done] { background: #f3f1ee; }
  details { margin-top: 0.75rem; padding: 0.75rem 1rem; border: 1px solid #55575b; border-radius: 6px; }
  summary { cursor: pointer; font-weight: 700; }
  a { color: inherit; }
</style>
<h1>Launching the new HMD site on Shopify</h1>
<p>Your storefront keeps its current design until step 6. Policy and product edits show right away. The web address, email and orders stay exactly as they are.</p>

<h2>1. Upload the theme</h2>
<ol>
  <li>In Shopify: <b>Online Store → Themes → Add theme → Upload zip file</b>. Pick <b>hmd-theme.zip</b> from this folder. Don't unzip it.</li>
  <li>It appears under your current theme as "HMD Performance", not live.</li>
</ol>

<h2>2. Paste the policies</h2>
<p><b>Settings → Policies.</b> For each one: open it, delete what's there, press the button here, paste, save. If the privacy policy says it's automated, switch it to your own text first. These go live right away, on the current site too.</p>
<p>${["refund", "privacy", "terms", "shipping", "contact"].map(copy).join("")}</p>
<p>If Contact information shows boxes to fill in instead of text, type the same details into them.</p>

<h2>3. Add the pages</h2>
<p><b>Online Store → Pages → Add page.</b> The titles matter: the theme recognizes these pages by them.</p>
<ol>
  <li>Title <b>Hear it</b>. Leave the content empty; the theme fills it with the trucks. Set it to visible and save.</li>
  <li>Title <b>Warranty</b>. Paste the text, set to visible, save.<br>${copy("warranty")}</li>
  <li>Title <b>FAQ</b>. Paste the text, set to visible, save. Later you can change questions right there: each Heading 3 is a question.<br>${copy("faq")}</li>
  <li>Open <b>Your Privacy Choices</b> (it already exists but is hidden). Keep what's in it, because Shopify's opt-out form is part of it. Paste this line at the very end, set to visible, save.<br>${copy("optout")}</li>
</ol>
<p>Installation, About us and Contact already exist. The theme shows the new design for them by itself.</p>
<p><b>The printed guide:</b> go to <b>Content → Files</b>, upload <b>HMD-Performance-Install-Guide.pdf</b> from this folder and copy its link. Then open <b>Customize</b> on the new theme, <b>Theme settings</b>, and paste it into <b>Printed guide (PDF link)</b>. The install page shows the download by itself.</p>

<h2>4. Update the products</h2>
<ol>
  <li><b>5" muffler:</b> the photos on it now are small screenshots. Replace them with the ones in your <b>5 in slip fit</b> folder so they stay sharp when customers zoom in.</li>
  <li><b>The three new products:</b> the shop page lists them under "Coming next". When one is ready to sell, add it under <b>Products</b> with one of these titles and it moves into the shop by itself:
    <b>4" V-band Muffler</b>, <b>5" V-band Muffler</b>, <b>Intake Horn Kit</b>. Its page shows the photos, price and description you give it.</li>
</ol>

<h2>5. Preview it</h2>
<ol>
  <li><b>Online Store → Themes</b>, next to the new theme press <b>⋯ → Preview</b>. Open it on your phone too.</li>
  <li>Check: press the valve, play a truck, open both products, tap a photo to zoom, open Warranty and FAQ.</li>
  <li>Buy one: press Buy now, tick the box, pay. In <b>Orders</b> the order must show <b>Policies agreed</b> under Additional details. Then refund it.</li>
  <li>Sign up with your own email in the footer and check that it shows up in <b>Customers</b>. After that the email popup won't show on that phone or computer again.</li>
  <li>If you see the old "Join our community" popup or a second checkbox: <b>Customize → App embeds</b> and turn it off.</li>
</ol>

<h2>6. Go live</h2>
<p><b>Online Store → Themes → ⋯ → Publish</b> on the new theme.</p>
<p><b>To undo it:</b> publish "HMD Performance Rebrand (Dec 2026)" again. The old site is back right away.</p>

<h2>Running it afterwards</h2>
<ul>
  <li><b>Price, stock, photos, new products:</b> change them in <b>Products</b>. The site follows. At zero stock it switches to "Email me when it's back".</li>
  <li><b>Shipping time, email address, social links:</b> <b>Customize → Theme settings → Store details</b>. One change updates every page.</li>
  <li><b>Email popup:</b> <b>Customize → Theme settings → Email popup</b>. Its text, how many pages to wait, or turn it off.</li>
  <li><b>Headlines, quotes, home photos, order of the home page:</b> <b>Customize</b>, click the section.</li>
  <li><b>Leave express buttons off.</b> The theme has none on purpose: Shop Pay and Apple Pay buttons on the product page or cart would skip the agreement box.</li>
</ul>

<h2>The texts, to read before pasting</h2>
${texts.map(([id, label, html]) => `<details><summary>${label.replace("&", "&amp;")}</summary><div id="${id}">${html}</div></details>`).join("\n")}
<script>
  for (const b of document.querySelectorAll("[data-copy]")) b.addEventListener("click", () => {
    const el = document.getElementById(b.dataset.copy);
    // Copies the plain structure (headings, lists, links) without this page's colors or fonts.
    const put = (e) => { e.preventDefault(); e.clipboardData.setData("text/html", el.innerHTML); e.clipboardData.setData("text/plain", el.innerText || el.textContent); };
    document.addEventListener("copy", put, { once: true });
    const ok = document.execCommand("copy");
    b.dataset.label ||= b.textContent;
    b.textContent = ok ? "Copied. Now paste it in Shopify" : "Couldn't copy: open the text below and copy it";
    b.dataset.done = "";
    setTimeout(() => { b.textContent = b.dataset.label; delete b.dataset.done; }, 3500);
  });
</script>
`,
);
console.log("dist-launch/: START HERE.html, hmd-theme.zip and the install guide PDF");
