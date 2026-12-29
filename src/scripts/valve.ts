// The valve. Every [data-valve-switch], and the valve in the photo ([data-valve-tap]), controls one shared state:
// <html data-mode="closed|open">. "closed" = quiet, grey page; "open" = loud, black page.
// The inline script in Base.astro applies the saved state before first paint.
// Pressing a switch also plays the real thing: a 6.7 Power Stroke idling while its HMD valve moves.
import { playable } from "./media";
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
}
// The phone browser's own bar follows the page color.
function tintBrowser(): void {
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = getComputedStyle(root).getPropertyValue("--bg").trim();
}

let settle = 0;
export function setMode(mode: Mode): void {
  if (root.dataset.mode === mode) return;
  // Colors only cross-fade while switching, never on page load.
  root.classList.add("mode-shifting");
  root.dataset.mode = mode;
  sync(mode);
  clearTimeout(settle); // A second press before the fade ends carries on from where the colors are.
  settle = window.setTimeout(() => {
    root.classList.remove("mode-shifting");
    tintBrowser();
  }, 360);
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

// Packed clips (see media.ts) are unpacked on first use; a plain file is already on the element.
async function play(mode: Mode): Promise<void> {
  const a = clip(mode);
  try {
    if (a.dataset.src && !a.src) {
      a.load(); // Inside the press, so Safari allows the sound once the clip has arrived.
      a.src = await playable(a.dataset.src);
      if (current() !== mode || !sound) return;
    }
    a.currentTime = 0;
    await a.play();
  } catch {
    // The browser refused or the file failed: the switch still works.
  }
}

sync(current());
tintBrowser();
showSound();

document.addEventListener("click", (event) => {
  const target = event.target as Element;
  if (target.closest(FLIPS)) {
    const next = current() === "open" ? "closed" : "open";
    setMode(next);
    if (sound) {
      silence();
      play(next);
    }
  } else if (target.closest("[data-sound-toggle]")) {
    sound = !sound;
    set(SOUND, sound ? "on" : "off");
    if (!sound) silence();
    showSound();
  }
});

// Fetch the clips as soon as someone reaches for a switch, so they play on the press.
const warm = (event: Event) => {
  if (!sound || !(event.target as Element).closest?.(FLIPS)) return;
  for (const m of ["open", "closed"] as const) {
    const a = clip(m);
    if (a.dataset.src) playable(a.dataset.src).then((url) => (a.src ||= url), () => {});
    else a.preload = "auto";
  }
};
for (const type of ["pointerover", "touchstart", "focusin"]) document.addEventListener(type, warm, { passive: true });
// Packed clips are small but slower to unpack, so on a page with a valve they're readied once the page is idle.
if (sound && document.querySelector(FLIPS) && clip("open").dataset.src) {
  addEventListener("load", () => setTimeout(() => warm({ target: document.querySelector(FLIPS) } as unknown as Event), 1500));
}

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
