// Product photos, full screen. Tap or click a photo to zoom in on that spot, drag to look around, swipe or use the arrows
// for the next one. Pinching works too.
const shots = [...document.querySelectorAll<HTMLButtonElement>("[data-zoom]")];

const icon = (d: string) => `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

if (shots.length) {
  const box = document.createElement("dialog");
  box.className = "zoom";
  box.setAttribute("aria-label", "Photos");
  box.innerHTML = `
    <div class="zoom-stage" data-stage tabindex="-1" autofocus><img alt="" draggable="false"></div>
    <div class="zoom-bar">
      <button class="icon-button" type="button" data-go="-1" aria-label="Previous photo">${icon("M15 5l-7 7 7 7")}</button>
      <p role="status" data-count></p>
      <button class="icon-button" type="button" data-in></button>
      <button class="icon-button" type="button" data-go="1" aria-label="Next photo">${icon("M9 5l7 7-7 7")}</button>
    </div>
    <button class="icon-button zoom-close" type="button" data-close aria-label="Close photos">${icon("M6 6l12 12M18 6L6 18")}</button>`;
  document.body.append(box);
  const stage = box.querySelector<HTMLElement>("[data-stage]")!;
  const img = stage.querySelector("img")!;
  const inOut = box.querySelector<HTMLButtonElement>("[data-in]")!;
  const count = box.querySelector("[data-count]")!;
  let at = 0;

  const zoomed = () => box.hasAttribute("data-zoomed");
  /** Zooms so the spot under (x, y) stays under the finger. Without a spot, the middle. */
  const zoom = (on: boolean, x?: number, y?: number) => {
    const r = img.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    const px = x === undefined ? 0.5 : Math.min(Math.max((x - r.left) / r.width, 0), 1);
    const py = y === undefined ? 0.5 : Math.min(Math.max((y - r.top) / r.height, 0), 1);
    img.style.width = on ? `${Math.round(r.width * (innerWidth < 700 ? 3 : 2.2))}px` : "";
    box.toggleAttribute("data-zoomed", on);
    inOut.setAttribute("aria-label", on ? "Zoom out" : "Zoom in");
    inOut.innerHTML = icon(on ? "M5 12h14" : "M12 5v14M5 12h14");
    if (on) {
      stage.scrollLeft = px * img.offsetWidth - ((x ?? s.left + s.width / 2) - s.left);
      stage.scrollTop = py * img.offsetHeight - ((y ?? s.top + s.height / 2) - s.top);
    }
  };
  const show = (i: number) => {
    at = (i + shots.length) % shots.length;
    const small = shots[at].querySelector("img")!;
    // The photo already on the page shows until the big one arrives.
    img.src = small.currentSrc || small.src;
    img.alt = small.alt;
    const big = new Image();
    const want = at;
    big.onload = () => want === at && (img.src = big.src);
    big.src = shots[at].dataset.zoom!;
    count.textContent = `${at + 1} of ${shots.length}`;
    img.style.aspectRatio = `${small.naturalWidth || 3} / ${small.naturalHeight || 2}`;
    zoom(false);
  };

  shots.forEach((b, i) =>
    b.addEventListener("click", () => {
      box.showModal();
      show(i);
    }),
  );
  box.querySelector("[data-close]")!.addEventListener("click", () => box.close());
  box.addEventListener("close", () => {
    zoom(false);
    shots[at].focus({ preventScroll: true });
    shots[at].scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  inOut.addEventListener("click", () => zoom(!zoomed()));
  for (const b of box.querySelectorAll<HTMLElement>("[data-go]")) b.addEventListener("click", () => show(at + Number(b.dataset.go)));
  box.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const d = e.key === "ArrowLeft" ? -1 : 1;
    if (zoomed()) stage.scrollBy({ left: d * 120 });
    else show(at + d);
  });

  // One press: a tap zooms, a sideways swipe changes photo, a mouse drag moves a zoomed photo (touch scrolls it natively).
  let start: { x: number; y: number; left: number; top: number } | null = null;
  stage.addEventListener("pointerdown", (e) => {
    start = e.isPrimary ? { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop } : null; // Two fingers: a pinch.
    if (start && e.pointerType === "mouse") stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!start || e.pointerType !== "mouse" || !zoomed()) return;
    stage.scrollLeft = start.left - (e.clientX - start.x);
    stage.scrollTop = start.top - (e.clientY - start.y);
  });
  stage.addEventListener("pointercancel", () => (start = null));
  stage.addEventListener("pointerup", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (Math.hypot(dx, dy) < 8) zoom(!zoomed(), e.clientX, e.clientY);
    else if (!zoomed() && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
  });
}
