// Assembles the Shopify theme: hand-written Liquid from theme/, plus the CSS, scripts, photos, clips and fonts this
// project already has. Run `npm run theme`; it writes dist-theme/ and dist-theme.zip, ready for Online Store → Themes.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import { build, transform } from "esbuild";
import sharp from "sharp";

const root = join(import.meta.dirname, "..");
const out = join(root, "dist-theme");
const zip = `${out}.zip`;
const at = (...p) => join(root, ...p);
const asset = (name, data) => writeFileSync(join(out, "assets", name), data);

rmSync(out, { recursive: true, force: true });
rmSync(zip, { force: true });
mkdirSync(join(out, "assets"), { recursive: true });
for (const dir of ["config", "layout", "locales", "sections", "snippets", "templates"]) cpSync(at("theme", dir), join(out, dir), { recursive: true });

// Styles: one file. Asset names sit side by side in Shopify, so font paths lose their folder.
const read = (p) => readFileSync(at(p), "utf8");
const css = [read("src/styles/colors.css"), read("src/styles/global.css").replace(/@import [^;]+;/, ""), read("theme/extra.css")].join("\n").replaceAll('url("/fonts/', 'url("');
asset("theme.css", (await transform(css, { loader: "css", minify: true })).code);

// Scripts: the same modules the preview site uses.
await build({ entryPoints: [at("src/scripts/shopify.ts")], bundle: true, minify: true, format: "esm", target: ["es2022", "safari16"], outfile: join(out, "assets", "theme.js") });

for (const f of ["archivo.woff2", "archivo-italic.woff2"]) cpSync(at("public/fonts", f), join(out, "assets", f));
for (const f of ["favicon.svg", "og.jpg"]) cpSync(at("public", f), join(out, "assets", f));

// Clips: packed as JSON, which src/scripts/media.ts unpacks. Shopify may refuse raw video files in a theme.
const pack = (name, type, file) => asset(`${name}.json`, JSON.stringify({ type, data: readFileSync(file).toString("base64") }));
pack("sound-valve-open", "audio/mp4", at("public/media/valve-open.m4a"));
pack("sound-valve-close", "audio/mp4", at("public/media/valve-close.m4a"));
for (const f of readdirSync(at("public/media/trucks"))) if (f.endsWith(".mp4")) pack(`truck-${basename(f, ".mp4")}`, "video/mp4", at("public/media/trucks", f));

// Photos: each one in the sizes the pages ask for, and a snippet that knows them all.
const photos = {
  "hero-cut": [480, 960, 1440], "muffler-4-side": [480, 890], "muffler-5-side": [480, 958],
  switch: [320, 640], "valve-inside": [320, 640], loop: [320, 640], "weld-tint": [800, 1600],
  kit: [320, 640], box: [320, 640], vband: [600, 1200], "vband-clamps": [400, 800],
  founders: [800, 1600], austin: [320, 640], forrest: [320, 640], giuseppe: [320, 640],
  prototype: [320, 576], tailgate: [320, 576], boxes: [320, 576], "two-mufflers": [640, 1280], "truck-sunset": [800, 1400, 2000],
};
const files = [...["src/assets/photos", "src/assets/photos/shoot"].flatMap((d) => readdirSync(at(d)).map((f) => ({ name: basename(f, extname(f)), file: at(d, f), widths: photos[basename(f, extname(f))] })))].filter((p) => p.widths);
if (files.length !== Object.keys(photos).length) throw new Error("A photo listed in build-theme.mjs is missing from src/assets/photos");
for (const f of readdirSync(at("src/assets/trucks"))) files.push({ name: `truck-${basename(f, extname(f))}`, file: at("src/assets/trucks", f), widths: [480, 720] });

let cases = "";
for (const { name, file, widths } of files) {
  const { width, height } = await sharp(file).metadata();
  const made = [...new Set(widths.map((w) => Math.min(w, width)))];
  for (const w of made) asset(`${name}-${w}.webp`, await sharp(file).resize(w).webp({ quality: 80, alphaQuality: 90 }).toBuffer());
  const w = made.at(-1);
  cases += `    when '${name}'\n      assign widths = '${made.join(",")}'\n      assign w = ${w}\n      assign h = ${Math.round((height * w) / width)}\n`;
}
writeFileSync(
  join(out, "snippets", "photo.liquid"),
  `{%- doc -%}
  One of the theme's built-in photos, in the sizes it was exported at. Written by scripts/build-theme.mjs.
  @param {string} name
  @param {string} alt
  @param {string} [sizes]
  @param {string} [class]
  @param {boolean} [priority] - load right away
{%- enddoc -%}
{%- liquid
  case name
${cases}  endcase
  assign list = widths | split: ','
-%}
{%- capture srcset -%}
  {%- for one in list -%}
    {%- assign file = name | append: '-' | append: one | append: '.webp' -%}
    {{ file | asset_url }} {{ one }}w{% unless forloop.last %}, {% endunless %}
  {%- endfor -%}
{%- endcapture -%}
<img src="{{ file | asset_url }}" srcset="{{ srcset | strip }}" sizes="{{ sizes | default: '100vw' }}" width="{{ w }}" height="{{ h }}" alt="{{ alt | escape }}"{% if class != blank %} class="{{ class }}"{% endif %} loading="{% if priority %}eager{% else %}lazy{% endif %}"{% if priority %} fetchpriority="high"{% endif %} decoding="async">
`,
);

// Shopify's own rules, checked here so a bad upload is caught before it's sent.
const all = readdirSync(out, { recursive: true, withFileTypes: true }).filter((e) => e.isFile());
const bad = all.filter((e) => !/^[a-z0-9_-]+(\.[a-z0-9]+)+$/.test(e.name.replace(".default.json", ".json").replace(/^404/, "x404")));
if (bad.length) throw new Error(`File names Shopify may refuse: ${bad.map((e) => e.name).join(", ")}`);
execFileSync("zip", ["-qrX", zip, "."], { cwd: out });
const size = readFileSync(zip).length;
if (size > 50e6) throw new Error("The zip is over Shopify's 50 MB limit");
console.log(`dist-theme.zip: ${all.length} files, ${(size / 1e6).toFixed(1)} MB`);
