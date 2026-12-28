import type { APIRoute } from "astro";
import { site } from "../site.config";
import { products } from "../data/catalog";
import { policies } from "../data/policies";

const paths = ["/", "/collections/all", "/pages/hear-it", ...products.map((p) => `/products/${p.handle}`), "/pages/installation", "/pages/about-us", "/pages/faq", "/pages/contact", ...policies.map((p) => p.path)];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
      .map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`)
      .join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
