// Photos from HMD's December 2026 product shoot (Canon EOS R), with the backdrop cut out.
// They're transparent, so the parts sit straight on the page in either mode.
import { findProduct, type Figure, type Photo } from "./catalog";
import switchPhoto from "../assets/photos/shoot/switch.webp";
import valveInside from "../assets/photos/shoot/valve-inside.webp";
import loop from "../assets/photos/shoot/loop.webp";
import weldTint from "../assets/photos/shoot/weld-tint.webp";

export const shoot = {
  switch: { src: switchPhoto, alt: "The illuminated 12V switch from the kit, with its wiring pigtail" },
  valveInside: { src: valveInside, alt: "Looking down the main pipe at the butterfly plate the actuator turns" },
  loop: { src: loop, alt: "Variable Muffler from the inlet end: the loop rises off the main pipe and runs through the canister" },
  weldTint: { src: weldTint, alt: "Heat-tinted TIG weld where the loop meets the main pipe" },
} satisfies Record<string, Photo>;

/** The home page's valve demo: the 4" from the shoot, which is also the muffler in the recording. */
export const heroFigure: Figure = { ...findProduct("new-4-variable-muffler")!.cutout, note: "Sound: our 4\" on a 6.7 Power Stroke." };
