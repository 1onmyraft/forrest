// Five color themes to choose from. The colors themselves are in src/styles/themes.css.
export const themes = [
  { id: 1, name: "Shop Floor", note: "Graphite, amber and HMD orange" },
  { id: 2, name: "Blackout", note: "Near-black, white type, orange buttons and headlines" },
  { id: 3, name: "High-Vis", note: "Charcoal and safety yellow, all yellow when it's loud" },
  { id: 4, name: "Raw Steel", note: "Steel page with black blocks, then black page with steel blocks" },
  { id: 5, name: "Blued Steel", note: "Heat-blued steel and straw gold, no orange" },
] as const;
