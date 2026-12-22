// Small remembered choices. Storage can be blocked, so every read and write is guarded.
export function get(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function set(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Works for this page, just isn't remembered.
  }
}

// The visitor's engine: picked once, then used for the truck they hear and to tag their email signup.
const ENGINE = "hmd-engine";
const IDS = ["powerstroke", "cummins", "duramax"];
export const engine = (): string | null => {
  const e = get(ENGINE);
  return e && IDS.includes(e) ? e : null;
};
export function setEngine(id: string): void {
  set(ENGINE, id);
  document.dispatchEvent(new CustomEvent("hmd:engine", { detail: id }));
}
export const onEngine = (fn: (id: string) => void): void =>
  document.addEventListener("hmd:engine", (e) => fn((e as CustomEvent<string>).detail));
