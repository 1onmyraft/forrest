// Trucks running an HMD muffler, cut from HMD's own videos (TikTok @hmd.fabs).
// "open"/"closed" come from HMD's on-screen captions unless a comment says otherwise. Times are seconds into the file
// in public/media/trucks/. Don't add trucks whose video mentions an emissions delete. To add a truck: drop an .mp4 there and a poster in src/assets/trucks/, then add an entry.
import type { ImageMetadata } from "astro";
import superDuty from "../assets/trucks/super-duty.jpg";
import denali from "../assets/trucks/denali.jpg";
import digRig from "../assets/trucks/dig-rig.jpg";
import longhorn from "../assets/trucks/longhorn.jpg";
import ram4 from "../assets/trucks/ram-4th-gen.jpg";
import ram5 from "../assets/trucks/ram-5th-gen.jpg";
import ram67 from "../assets/trucks/ram-6-7.jpg";
import riverRam from "../assets/trucks/river-ram.jpg";
import blueFord from "../assets/trucks/blue-super-duty.jpg";

export type Engine = "powerstroke" | "cummins" | "duramax";
export const engines: { id: Engine; label: string }[] = [
  { id: "powerstroke", label: "Power Stroke" },
  { id: "cummins", label: "Cummins" },
  { id: "duramax", label: "Duramax" },
];

export interface Cut {
  label: string;
  valve: "open" | "closed" | "both";
  start: number;
  end: number;
}
export interface Truck {
  id: string;
  name: string;
  engine: Engine;
  /** Engine as HMD describes it. */
  spec: string;
  /** Muffler size, only where HMD states it. */
  size?: 4 | 5;
  note: string;
  poster: ImageMetadata;
  alt: string;
  tiktok: string;
  cuts: Cut[];
}

export const trucks: Truck[] = [
  {
    id: "super-duty",
    name: "Ford Super Duty",
    engine: "powerstroke",
    spec: "6.7 Power Stroke",
    size: 4,
    note: "A customer's truck, with the valve wired into the factory AUX switches.",
    poster: superDuty,
    alt: "White Ford Super Duty on a dirt lot in front of an orchard",
    tiktok: "7710292462094470430",
    cuts: [
      { label: "Closed, idle", valve: "closed", start: 4.4, end: 6.9 },
      { label: "Open, idle", valve: "open", start: 0.1, end: 3.8 },
      { label: "Closed, revving", valve: "closed", start: 14.65, end: 18.2 },
      { label: "Open, revving", valve: "open", start: 10.55, end: 14.2 },
    ],
  },
  {
    id: "denali",
    name: "2026 GMC Denali",
    engine: "duramax",
    spec: "L5P Duramax",
    size: 5,
    note: "Brand-new truck, 5\" muffler, one switch in the cab.",
    poster: denali,
    alt: "White GMC Sierra Denali on a gravel road under trees",
    tiktok: "7653531261197126943",
    cuts: [
      { label: "Closed", valve: "closed", start: 0.05, end: 1.35 },
      { label: "Open", valve: "open", start: 1.55, end: 3.05 },
    ],
  },
  {
    id: "dig-rig",
    name: "The Dig Rig",
    engine: "cummins",
    spec: "Ram, Cummins, G56 six-speed, big turbo",
    size: 4,
    note: "\"About as southern as it gets\": paint-matched ranch hand and pinstripes.",
    poster: digRig,
    alt: "White Ram with a black ranch hand bumper in the HMD shop",
    tiktok: "7717561141542669582",
    cuts: [
      { label: "Closed", valve: "closed", start: 4.2, end: 8.0 },
      { label: "Open", valve: "open", start: 0.05, end: 3.7 },
    ],
  },
  {
    id: "ram-4th-gen",
    name: "Fourth-gen Ram",
    engine: "cummins",
    spec: "Cummins",
    size: 4,
    note: "Customer install. He wanted the switch in the console, so that's where it went.",
    poster: ram4,
    alt: "White fourth-generation Ram mega cab parked in a driveway",
    tiktok: "7679959216156609822",
    cuts: [
      { label: "Closed", valve: "closed", start: 0.2, end: 5.0 },
      { label: "Open", valve: "open", start: 5.25, end: 8.0 },
    ],
  },
  {
    id: "longhorn",
    name: "Ram Longhorn",
    engine: "cummins",
    spec: "Cummins, G56 six-speed, big turbo",
    note: "The crew's own. \"Probably the best mod I've done to the truck.\"",
    poster: longhorn,
    alt: "White Ram Longhorn on grass under oak trees",
    tiktok: "7714127236214918431",
    cuts: [
      { label: "Closed", valve: "closed", start: 0.1, end: 2.3 },
      { label: "Open", valve: "open", start: 2.55, end: 4.8 },
    ],
  },
  {
    id: "ram-5th-gen",
    name: "Fifth-gen Ram",
    engine: "cummins",
    spec: "Second-gen swapped Cummins",
    size: 5,
    note: "The 5\" at idle, right behind the tailpipe.",
    poster: ram5,
    alt: "Tail light, rear wheel and exhaust tip of a dark grey Ram",
    tiktok: "7604782415889845534",
    // Not captioned in the video: open/closed set from the clear drop in high frequencies at 4.0 s. Owner to confirm.
    cuts: [
      { label: "Closed", valve: "closed", start: 4.15, end: 6.4 },
      { label: "Open", valve: "open", start: 0.3, end: 3.8 },
    ],
  },
  {
    id: "river-ram",
    name: "River truck",
    engine: "cummins",
    spec: "Ram, Cummins",
    note: "April 2025, still testing. Backing a boat down to the water.",
    poster: riverRam,
    alt: "Black Ram on a sandy river bank with a boat trailer",
    tiktok: "7496530895369800990",
    cuts: [
      { label: "Closed", valve: "closed", start: 4.15, end: 6.4 },
      { label: "Open", valve: "open", start: 0.05, end: 3.8 },
    ],
  },
  {
    id: "ram-6-7",
    name: "White Ram 6.7",
    engine: "cummins",
    spec: "Second-gen swapped 6.7 Cummins",
    size: 5,
    note: "5\" muffler, first open and then closed up.",
    poster: ram67,
    alt: "Rear corner and exhaust tip of a white Ram on gravel",
    tiktok: "7654251935423384863",
    cuts: [
      { label: "Closed", valve: "closed", start: 6.3, end: 9.3 },
      { label: "Open", valve: "open", start: 0.2, end: 5.8 },
    ],
  },
  {
    id: "blue-super-duty",
    name: "Blue steel-body Ford",
    engine: "powerstroke",
    spec: "Power Stroke",
    size: 5,
    note: "Called the cleanest steel-body around. Idle, then a rev.",
    poster: blueFord,
    alt: "Dark blue Ford Super Duty with the hood up at the shop at night",
    tiktok: "7602662081518783775",
    cuts: [{ label: "Idle, then a rev", valve: "both", start: 0, end: 6.3 }],
  },
];

/** Best match for an engine, preferring the given muffler size. */
export const truckFor = (engine: Engine, size?: number): Truck =>
  trucks.find((t) => t.engine === engine && t.size && (!size || t.size === size)) ?? trucks.find((t) => t.engine === engine)!;
