// Email signups: the popup, the "email me" box on product pages, and the engine tag on every form.
import { engine, get, set } from "./prefs";

const SIGNED_UP = "hmd-signed-up";
const VISIT = "hmd-visit";
const LAST_FORM = "hmd-last-form";
const popup = document.querySelector<HTMLDialogElement>("[data-popup]");

// "Email me when it's back" links land on #notify with the form already open.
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
    set(SIGNED_UP, "1"); // Never ask again.
    set(LAST_FORM, form.id);
  });
}

// Shopify answers on a fresh page, inside the form that was sent. Open whatever that form is folded into.
const sent = get(LAST_FORM);
const answer = sent && document.getElementById(sent)?.querySelector("[role=status], [role=alert]");
if (sent) set(LAST_FORM, "");
if (answer) {
  if (answer.matches("[role=alert]")) set(SIGNED_UP, "");
  const details = answer.closest("details");
  if (details) details.open = true;
  if (popup?.contains(answer)) popup.showModal();
}

if (popup) {
  for (const b of popup.querySelectorAll("[data-popup-close]")) b.addEventListener("click", () => popup.close());
  popup.addEventListener("click", (e) => e.target === popup && popup.close());
}

// Opens once per visit, after the visitor has scrolled through a couple of different pages. Half an hour away is a new visit.
interface Visit {
  pages: string[];
  asked: boolean;
  last: number;
}
if (popup && !answer && !get(SIGNED_UP)) {
  const read = (): Visit => {
    try {
      const v = JSON.parse(get(VISIT) ?? "") as Visit;
      if (Date.now() - v.last < 30 * 60e3) return v;
    } catch {
      // First page of the first visit.
    }
    return { pages: [], asked: false, last: 0 };
  };
  const save = (v: Visit) => set(VISIT, JSON.stringify({ ...v, last: Date.now() }));
  save(read());

  const busy = () =>
    !!document.querySelector("dialog[open], .menu[open], [data-playing], .notify[open]") ||
    !!document.activeElement?.closest("form, [data-buy]") ||
    [...document.querySelectorAll<HTMLMediaElement>("audio, video")].some((m) => !m.paused);

  let timer = 0;
  const check = () => {
    // A page counts once it's been scrolled about a screen, or to the end if it's shorter.
    const end = document.documentElement.scrollHeight - innerHeight;
    if (scrollY < Math.min(innerHeight * 0.9, end * 0.9) || end < 40) return;
    const visit = read();
    if (!visit.pages.includes(location.pathname)) {
      visit.pages.push(location.pathname);
      save(visit);
    }
    const enough = visit.pages.length >= Number(popup.dataset.pages);
    if (enough && !visit.asked && busy()) {
      timer ||= window.setInterval(check, 1000); // Wait until they're done with what they're doing.
      return;
    }
    window.removeEventListener("scroll", check);
    clearInterval(timer);
    if (!enough || visit.asked || get(SIGNED_UP)) return;
    save({ ...visit, asked: true });
    popup.showModal();
  };
  window.addEventListener("scroll", check, { passive: true });
}
