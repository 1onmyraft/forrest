// The valve switch. Every [data-valve-switch] on the page controls one shared state:
// <html data-mode="closed|open">. "closed" = quiet, light page; "open" = loud, dark page.
// The inline script in Base.astro applies the saved state before first paint.

export type Mode = "closed" | "open";
const KEY = "hmd-valve";
const root = document.documentElement;

function sync(mode: Mode): void {
  for (const el of document.querySelectorAll<HTMLElement>("[data-valve-switch]")) {
    el.setAttribute("aria-checked", String(mode === "open"));
  }
}

export function setMode(mode: Mode): void {
  if (root.dataset.mode === mode) return;
  // Colors only cross-fade while switching, never on page load.
  root.classList.add("mode-shifting");
  root.dataset.mode = mode;
  sync(mode);
  window.setTimeout(() => root.classList.remove("mode-shifting"), 500);
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // Storage blocked: the switch still works for this page.
  }
}

sync(root.dataset.mode === "open" ? "open" : "closed");
document.addEventListener("click", (event) => {
  const el = (event.target as Element).closest("[data-valve-switch]");
  if (el) setMode(root.dataset.mode === "open" ? "closed" : "open");
});
// Another tab flipped it.
window.addEventListener("storage", (event) => {
  if (event.key === KEY && (event.newValue === "open" || event.newValue === "closed")) setMode(event.newValue);
});
