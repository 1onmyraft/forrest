// Close the mobile menu on outside click or Escape.
const menu = document.querySelector<HTMLDetailsElement>(".menu")!;
document.addEventListener("click", (e) => {
  if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
});
menu.addEventListener("focusout", (e) => {
  if (e.relatedTarget && !menu.contains(e.relatedTarget as Node)) menu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary")!.focus();
  }
});
export {};
