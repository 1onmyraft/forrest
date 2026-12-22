// The site can be served from a sub-path (e.g. https://1onmyraft.github.io/forrest/ for the preview).
// Astro sets BASE_URL from `base` in astro.config.ts; every internal link goes through link().

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a root-relative path ("/pages/faq") with the deploy base. */
export const link = (path: string) => (path === "/" ? `${base}/` : base + path);

/** Remove the deploy base, giving the path the page has on the real store. */
export const storePath = (pathname: string) => pathname.slice(base.length) || "/";

/** Preview builds tell search engines to skip them so they don't compete with the real store. */
export const isPreview = import.meta.env.PUBLIC_PREVIEW === "1";
