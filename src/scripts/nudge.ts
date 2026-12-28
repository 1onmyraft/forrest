// Decides when the corner email prompt may appear, and tags every signup with the visitor's engine if they picked one.
import { engine, get, set } from "./prefs";

const QUIET = "hmd-nudge-quiet-until";
const box = document.querySelector<HTMLElement>("[data-nudge]");

// "Email me about the next batch" links land on #notify with the form already open.
const openNotify = () => {
  const notify = document.querySelector<HTMLDetailsElement>("#notify");
  if (notify && location.hash === "#notify") notify.open = true;
};
openNotify();
window.addEventListener("hashchange", openNotify);

for (const form of document.querySelectorAll<HTMLFormElement>("[data-email-form]")) {
  form.addEventListener("submit", () => {
    const tags = form.querySelector<HTMLInputElement>("[data-tags]")!;
    const e = engine();
    if (e && !tags.value.includes("engine-")) tags.value += `, engine-${e}`;
    set(QUIET, String(Date.now() + 3650 * 864e5)); // They signed up: don't ask again.
  });
}

if (box && !(Number(get(QUIET)) > Date.now())) {
  const arrived = Date.now();
  const buy = document.querySelector("[data-buy], .notify");
  let timer = 0;

  const busy = () =>
    !!document.querySelector("dialog[open], .menu[open], [data-playing], .notify[open]") ||
    !!document.querySelector<HTMLElement>("[data-buybar]")?.checkVisibility() || // One bar at a time.
    !!document.activeElement?.closest("form, [data-buy]") ||
    [...document.querySelectorAll<HTMLMediaElement>("audio, video")].some((m) => !m.paused);
  // Interest: scrolled past the buy box on a product, or a good way down any other page.
  const interested = () => (buy ? buy.getBoundingClientRect().bottom < 0 : window.scrollY > window.innerHeight * 1.5);
  const atSignup = () => {
    const foot = document.querySelector(".site-footer");
    return !!foot && foot.getBoundingClientRect().top < window.innerHeight;
  };

  const check = () => {
    if (Date.now() - arrived < Number(box.dataset.seconds) * 1000 || !interested() || busy() || atSignup()) return;
    window.removeEventListener("scroll", check);
    clearInterval(timer);
    box.hidden = false;
    // One showing per visitor for a while, even if they ignore it.
    set(QUIET, String(Date.now() + Number(box.dataset.days) * 864e5));
  };
  window.addEventListener("scroll", check, { passive: true });
  timer = window.setInterval(check, 1000);

  const close = () => (box.hidden = true);
  box.querySelector("[data-nudge-close]")!.addEventListener("click", close);
  box.addEventListener("keydown", (e) => e.key === "Escape" && close());
}
