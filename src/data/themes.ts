// The two color themes HMD is choosing between. The colors are in src/styles/themes.css.
export const themes = {
  "shop-floor": "Shop Floor",
  "high-vis": "High-Vis",
} as const;
export type Theme = keyof typeof themes;
