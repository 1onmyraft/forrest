// The browser's own bar follows the page color, and the preview's color button works.
import { set } from "./prefs";

const root = document.documentElement;
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
const picker = document.querySelector<HTMLElement>("[data-picker]");
const names: Record<string, string> = JSON.parse(picker?.dataset.names ?? "{}");

function sync(): void {
  meta.content = getComputedStyle(root).getPropertyValue("--bg").trim();
  if (picker) picker.querySelector("[data-picker-name]")!.textContent = names[root.dataset.theme!];
}
sync();
new MutationObserver(sync).observe(root, { attributeFilter: ["data-mode", "data-theme"] });

picker?.addEventListener("click", () => {
  const ids = Object.keys(names);
  const next = ids[(ids.indexOf(root.dataset.theme!) + 1) % ids.length];
  root.dataset.theme = next;
  set("hmd-theme", next);
});
