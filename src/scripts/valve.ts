// The valve. Every [data-valve-switch], and the valve in the photo ([data-valve-tap]), controls one shared state:
// <html data-mode="closed|open">. "closed" = quiet, grey page; "open" = loud, black page.
// The inline script in Base.astro applies the saved state before first paint.
// Pressing a switch also plays the real thing: a 6.7 Power Stroke idling while its HMD valve moves.
import { get, set } from "./prefs";

export type Mode = "closed" | "open";
const KEY = "hmd-valve";
const SOUND = "hmd-sound";
const FLIPS = "[data-valve-switch], [data-valve-tap]";
const root = document.documentElement;
const clip = (mode: Mode) => document.querySelector<HTMLAudioElement>(`[data-valve-sound="${mode}"]`)!;
const current = (): Mode => (root.dataset.mode === "open" ? "open" : "closed");

function sync(mode: Mode): void {
  for (const el of document.querySelectorAll<HTMLElement>("[data-valve-switch]")) {
    el.setAttribute("aria-checked", String(mode === "open"));
  }
  // The phone browser's own bar follows the page color.
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = getComputedStyle(root).getPropertyValue("--bg").trim();
}

export function setMode(mode: Mode): void {
  if (root.dataset.mode === mode) return;
  // Colors only cross-fade while switching, never on page load.
  root.classList.add("mode-shifting");
  root.dataset.mode = mode;
  sync(mode);
  window.setTimeout(() => root.classList.remove("mode-shifting"), 500);
  set(KEY, mode);
}

let sound = get(SOUND) !== "off";
function showSound(): void {
  for (const el of document.querySelectorAll<HTMLElement>("[data-sound-toggle]")) {
    el.dataset.on = String(sound);
  }
}
function silence(): void {
  for (const m of ["open", "closed"] as const) clip(m).pause();
}

sync(current());
showSound();

document.addEventListener("click", (event) => {
  const target = event.target as Element;
  if (target.closest(FLIPS)) {
    const next = current() === "open" ? "closed" : "open";
    setMode(next);
    if (sound) {
      silence();
      clip(next).currentTime = 0;
      clip(next).play().catch(() => {}); // The browser refused or the file failed: the switch still works.
    }
  } else if (target.closest("[data-sound-toggle]")) {
    sound = !sound;
    set(SOUND, sound ? "on" : "off");
    if (!sound) silence();
    showSound();
  }
});

// Fetch the next clip as soon as someone reaches for a switch, so it plays on the press.
const warm = (event: Event) => {
  if (sound && (event.target as Element).closest?.(FLIPS)) clip(current() === "open" ? "closed" : "open").preload = "auto";
};
for (const type of ["pointerover", "touchstart", "focusin"]) document.addEventListener(type, warm, { passive: true });

// One sound at a time, across the switch and every video.
document.addEventListener(
  "play",
  (event) => {
    for (const m of document.querySelectorAll<HTMLMediaElement>("audio, video")) if (m !== event.target) m.pause();
  },
  true,
);

// Another tab flipped it (silently).
window.addEventListener("storage", (event) => {
  if (event.key === KEY && (event.newValue === "open" || event.newValue === "closed")) setMode(event.newValue);
});
