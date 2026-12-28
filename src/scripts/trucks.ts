// Truck cards and the engine picker.
import { playable } from "./media";
import { engine, setEngine, onEngine } from "./prefs";

let stop: (() => void) | null = null;

for (const card of document.querySelectorAll<HTMLElement>("[data-truck]")) {
  const media = card.querySelector<HTMLElement>(".truck-media")!;
  const state = card.querySelector<HTMLElement>(".truck-state")!;
  const buttons = [...card.querySelectorAll<HTMLButtonElement>(".truck-controls button")];
  let video: HTMLVideoElement | null = null;
  let frame = 0;
  let running = false; // True only between a clip really starting and stopping.

  const reset = () => {
    cancelAnimationFrame(frame);
    running = false;
    video?.pause();
    delete card.dataset.playing;
    for (const b of buttons) b.setAttribute("aria-pressed", "false");
    if (stop === reset) stop = null;
  };

  const play = async (button: HTMLButtonElement) => {
    const wasPlaying = button.getAttribute("aria-pressed") === "true";
    stop?.();
    if (wasPlaying) return;
    stop = reset;
    button.setAttribute("aria-pressed", "true");
    card.dataset.playing = button.dataset.valve!;
    state.textContent = { open: "Valve open", closed: "Valve closed", both: "" }[button.dataset.valve!] ?? "";
    if (!video) {
      video = document.createElement("video");
      video.playsInline = true;
      video.preload = "auto";
      video.tabIndex = -1;
      video.setAttribute("aria-hidden", "true");
      media.append(video);
      video.load(); // Inside the press, so Safari lets this video play with sound once the clip has arrived.
    }
    const v = video;
    // Something else started (the valve switch, another card) or the browser paused it. The pause event from
    // switching cuts on this same card arrives late, so it only counts while a clip is running.
    v.onpause = () => running && reset();
    const fail = () => {
      reset();
      state.textContent = "Couldn't play this one. Try the TikTok link.";
      card.dataset.failed = "";
    };
    delete card.dataset.failed;
    v.onerror = () => v.src && fail();
    const start = Number(button.dataset.start);
    const end = Number(button.dataset.end);
    // Some cuts are barely over a second. Repeat those so there's about six seconds to listen to.
    let left = Math.ceil(6 / (end - start));
    try {
      if (!v.src) {
        const url = await playable(card.dataset.src!);
        if (button.getAttribute("aria-pressed") !== "true") return;
        v.src = url;
      }
      if (v.readyState < 1) await new Promise((ok, no) => (v.addEventListener("loadedmetadata", ok, { once: true }), v.addEventListener("error", no, { once: true })));
      if (button.getAttribute("aria-pressed") !== "true") return;
      v.currentTime = start;
      await v.play();
      running = true;
    } catch {
      if (button.getAttribute("aria-pressed") === "true") fail();
      return;
    }
    const tick = () => {
      if (v.currentTime >= end || v.ended) {
        if (--left < 1) return reset();
        v.currentTime = start;
        if (v.paused) v.play().catch(reset);
      }
      frame = requestAnimationFrame(tick);
    };
    tick();
  };
  for (const b of buttons) b.addEventListener("click", () => play(b));
}

for (const box of document.querySelectorAll<HTMLElement>("[data-engine-hear]")) {
  const show = (id: string) => {
    for (const b of box.querySelectorAll<HTMLElement>("[data-pick]")) b.setAttribute("aria-pressed", String(b.dataset.pick === id));
    for (const t of box.querySelectorAll<HTMLElement>("[data-for]")) {
      const hide = t.dataset.for !== id;
      if (hide && !t.hidden && t.querySelector("[data-playing]")) stop?.();
      t.hidden = hide;
    }
  };
  const saved = engine();
  if (saved) show(saved);
  onEngine(show);
  box.addEventListener("click", (e) => {
    const pick = (e.target as Element).closest<HTMLElement>("button[data-pick]");
    if (pick) setEngine(pick.dataset.pick!);
  });
}
