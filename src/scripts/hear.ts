// The trucks page: show trucks by engine.
import { engine, setEngine } from "./prefs";

const bar = document.querySelector<HTMLElement>("[data-truck-filter]");
if (bar) {
  const status = document.querySelector<HTMLElement>("[data-filter-status]")!;
  const cards = [...document.querySelectorAll<HTMLElement>(".truck-wall [data-truck]")];
  const show = (id: string) => {
    const b = bar.querySelector(`[data-filter="${id}"]`);
    for (const x of bar.querySelectorAll("[data-filter]")) x.setAttribute("aria-pressed", String(x === b));
    for (const c of cards) {
      c.hidden = id !== "all" && c.dataset.engine !== id;
      if (c.hidden) c.querySelector("video")?.pause();
    }
  };
  // Picked an engine on another page? Start there.
  const saved = engine();
  if (saved) show(saved);
  bar.addEventListener("click", (e) => {
    const id = (e.target as Element).closest<HTMLElement>("[data-filter]")?.dataset.filter;
    if (!id) return;
    show(id);
    status.textContent = `${cards.filter((c) => !c.hidden).length} trucks shown`;
    if (id !== "all") setEngine(id);
  });
}
