// The browser's own bar follows the page color, and the preview's color picker works.
import { set } from "./prefs";

const root = document.documentElement;
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
const picker = document.querySelector<HTMLDetailsElement>("[data-picker]");

function sync(): void {
  meta.content = getComputedStyle(root).getPropertyValue("--bg").trim();
  for (const b of document.querySelectorAll<HTMLElement>("[data-theme-pick]")) {
    const on = b.dataset.themePick === root.dataset.theme;
    b.setAttribute("aria-pressed", String(on));
    if (on) picker!.querySelector("[data-picker-name]")!.textContent = b.querySelector("strong")!.textContent!.replace(/^\d\. /, "");
  }
}
sync();
new MutationObserver(sync).observe(root, { attributeFilter: ["data-mode", "data-theme"] });

picker?.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLElement>("[data-theme-pick]");
  if (!b) return;
  root.dataset.theme = b.dataset.themePick!;
  set("hmd-theme", b.dataset.themePick!);
});
document.addEventListener("click", (e) => {
  if (picker?.open && !picker.contains(e.target as Node)) picker.open = false;
});
