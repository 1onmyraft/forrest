// Photos from HMD's December 2026 product shoot (Canon EOS R), with the backdrop cut out.
// Size isn't recorded per photo, so these are used only where the size doesn't matter.
// They're transparent, so the parts sit straight on the page in either mode.
import type { Figure, Photo } from "./catalog";
import heroCut from "../assets/photos/shoot/hero-cut.png";
import switchPhoto from "../assets/photos/shoot/switch.webp";
import valveInside from "../assets/photos/shoot/valve-inside.webp";
import loop from "../assets/photos/shoot/loop.webp";
import weldTint from "../assets/photos/shoot/weld-tint.webp";
import actuatorMount from "../assets/photos/shoot/actuator-mount.webp";
import loopJunction from "../assets/photos/shoot/loop-junction.webp";
import vband from "../assets/photos/shoot/vband.webp";
import vbandClamps from "../assets/photos/shoot/vband-clamps.webp";
import kit from "../assets/photos/shoot/kit.webp";
import box from "../assets/photos/shoot/box.webp";

export const shoot = {
  switch: { src: switchPhoto, alt: "The illuminated 12V switch from the kit, with its wiring pigtail" },
  valveInside: { src: valveInside, alt: "Looking down the main pipe at the butterfly plate the actuator turns" },
  loop: { src: loop, alt: "Variable Muffler from the inlet end: the loop rises off the main pipe and runs through the canister" },
  weldTint: { src: weldTint, alt: "Heat-tinted TIG weld where the loop meets the main pipe" },
  actuatorMount: { src: actuatorMount, alt: "Actuator bracket bolted beside the welded loop junction" },
  loopJunction: { src: loopJunction, alt: "The loop leg welded to the main pipe next to the actuator" },
  vband: { src: vband, alt: "Variable Muffler with flanged V-band ends" },
  vbandClamps: { src: vbandClamps, alt: "Two V-band clamps and the wiring harness in front of a V-band muffler" },
  kit: { src: kit, alt: "The kit: muffler, two band clamps, the braided wiring harness and the switch" },
  box: { src: box, alt: "A muffler packed in its cut foam insert inside the shipping box" },
} satisfies Record<string, Photo>;

/** The home page's valve demo, traced over a slip-fit muffler from the shoot (geometry in 958-wide units). */
export const heroFigure: Figure = {
  src: heroCut,
  alt: "Variable Muffler, side profile, with the actuator on the main pipe",
  note: "Simplified drawing over a real HMD muffler. Sound: our 4\" on a 6.7 Power Stroke, idling.",
  viewW: 958,
  pipeY: 298,
  valveX: 639,
  valveR: 34,
  loop: "M 0 298 H 172 C 204 298 214 277 214 250 V 213 C 214 161 262 118 319 118 H 639 C 708 118 770 161 770 213 V 250 C 770 277 780 298 812 298 H 958",
};
