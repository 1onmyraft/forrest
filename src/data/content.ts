// Copy shared across pages. Product and install facts from hmdperformance.com and HMD's printed guide.
import { policyPath } from "./policies";

export interface Faq {
  q: string;
  a: string[];
  link?: { label: string; path: string };
}

// Answers come only from HMD's December 25, 2026 policies, their printed install guide and the product listings.
// HMD's own FAQ is coming separately: replace these when it arrives. Don't add questions about road legality.
export const faqs: Faq[] = [
  {
    q: "When will my order ship?",
    a: [
      "In-stock orders are processed within 2–5 business days, not counting weekends and holidays. You'll get an email with tracking once yours has shipped.",
      "US delivery usually takes 3–7 business days after that. If we can't ship in time, we'll contact you, and you can agree to the new date or cancel for a full refund.",
    ],
    link: { label: "Shipping Policy", path: policyPath("shipping-policy") },
  },
  {
    q: "Can I cancel my order?",
    a: ["Yes, until it ships. Once it has shipped, it follows the return policy."],
    link: { label: "Shipping Policy", path: policyPath("shipping-policy") },
  },
  {
    q: "What does the warranty cover?",
    a: [
      "The welds, against cracking or separating because of a defect, for as long as you own the muffler. The electric valve actuator, the wiring harness and the switch have their own 2-year warranty from purchase.",
      "It's for the original buyer, and it doesn't cover damage from improper installation. Labor and removal aren't included.",
    ],
    link: { label: "Limited Lifetime Weld Warranty", path: policyPath("warranty") },
  },
  {
    q: "Which size do I need?",
    a: ["Match the muffler to your exhaust pipe's outside diameter, 4\" or 5\". Not sure? Email us your truck, engine and a photo of where it would go, and we'll check it before you order."],
    link: { label: "Ask about fitment", path: "/pages/contact" },
  },
  {
    q: "Can I return it if it doesn't fit?",
    a: [
      "Yes, within 30 days of receiving it, if it's unused, uninstalled and in its original packaging. Email us first. You pay return shipping unless we made a mistake.",
      "Once it has been installed or test-fitted, it can't be returned. Measure your pipe and the space under the truck before it comes out of the box.",
    ],
    link: { label: "Return & Refund Policy", path: policyPath("refund-policy") },
  },
  {
    q: "What if it arrives damaged?",
    a: ["Email us within 48 hours of delivery with your order number and photos of the part and the packaging. If approved, we'll repair, replace or refund it. Notice something later? Contact us anyway."],
    link: { label: "Return & Refund Policy", path: policyPath("refund-policy") },
  },
  {
    q: "Do you ship to Canada?",
    a: ["Yes. Rates are calculated at checkout. Import duties, taxes and customs fees are paid by the buyer."],
    link: { label: "Shipping Policy", path: policyPath("shipping-policy") },
  },
];

/** From HMD's updated install guide (December 2026), like the steps below. */
export const finalChecks = [
  "Cycle the valve with the switch while the engine runs. Open is louder, closed is quieter.",
  "Look for binding, interference and exhaust leaks.",
  "Recheck all clamps, and make sure the exhaust is securely mounted.",
  "Make sure no wiring touches anything hot, moving or part of the suspension.",
  "Inspect and retighten it all again after the first heat cycle.",
];

/** From section 3 of the Terms of Service, plus the battery step from HMD's printed booklet (Rev. 1, December 2026). */
export const safety = [
  "Park on level ground, set the parking brake, and let the exhaust cool completely.",
  "Working underneath? Support the truck securely, for example with jack stands. Never rely on a jack alone.",
  "Wear eye protection and gloves.",
  "Disconnect the negative battery terminal before you wire anything.",
  "Don't run the engine in an enclosed space. Exhaust contains carbon monoxide, which can be deadly.",
];

export interface Step {
  title: string;
  body: string;
}

/** From the printed booklet: "If something is not right". */
export const troubleshooting: Step[] = [
  { title: "Valve does not move", body: "Check the 5-amp fuse, power and ground, and that the connector is seated." },
  { title: "Fuse keeps blowing", body: "Exposed bronze terminals are touching. The heat shrink must cover them." },
  { title: "Loose connection", body: "Push the connector home. Make sure the ground is clean and tight." },
];

export const installSteps: Step[] = [
  {
    title: "Prep your truck",
    body: "Park on level ground, set the parking brake, and let the exhaust cool completely. If your truck sits low, put it on jack stands for clearance.",
  },
  {
    title: "Measure your muffler section",
    body: "Check your pipe size and the space under the truck before you remove any pipe. Our Variable Muffler fits in most 30\" muffler sections on truck exhausts. If it does not fit, measure the section of pipe and cut. Note: the slip-fit ends slide about 1.5\" over your existing pipe on each side, so take this into account before cutting. Use a cutoff wheel or Sawzall. Deburr the pipe ends so the clamps seat clean.",
  },
  {
    title: "Test fit the muffler",
    body: "Slide it into place with the band clamps loose and check that the inlet and outlet line up. Do not let the actuator hang down or sit against the chassis. Ensure the Variable Muffler is oriented correctly; the valve should be closest to the engine, not the rear of the truck. Ensure nothing contacts the muffler under suspension load or travel.",
  },
  {
    title: "Tighten the clamps",
    body: "Tighten the band clamps with a 15mm socket (an impact driver makes it quick).",
  },
  {
    title: "Run the wiring harness",
    body: "Connect and route the harness from the valve actuator to your battery, fuse box or other power source, then run the switch from the battery or power source to the desired switch location inside the cab. When wiring, don't let the harness touch any exhaust pipe, moving parts or sharp edges. Zip-tie it every 12 inches. Through the firewall or a body panel, use a grommet so metal does not rub the wire. Ensure suspension travel does not interfere.",
  },
  {
    title: "Mount the switch",
    body: "Pick a spot you can reach without looking: center console, a dash blank or an aftermarket switch panel. Mount the switch and connect the harness. Push the switch connector in until it is fully seated; the clear heat shrink has to cover the bronze terminals.",
  },
  {
    title: "Wire to power",
    body: "Black wire to chassis ground or the negative battery terminal. Red wire to constant or switched 12V power. Either works: the valve stays where you left it, power connected or not. Make sure the inline fuse is seated.",
  },
  {
    title: "Test it",
    body: "Reconnect the negative battery terminal. Start the engine and hit the switch. You should hear the valve click. Run the truck in both modes, then button everything up.",
  },
];

/** The home page's short version. */
export const installShort: Step[] = [
  { title: "Remove", body: "Take out your old muffler section. Ours fits in most 30\" sections." },
  { title: "Clamp", body: "Slide it in with the valve closest to the engine and tighten the band clamps." },
  { title: "Wire", body: "Red to 12V power, black to ground, switch where you can reach it." },
  { title: "Done", body: "Start the engine and hit the switch. You should hear the valve click." },
];

export const inTheBox = [
  "Variable muffler (4\" or 5\")",
  "2 stainless band clamps",
  "Braided wiring harness with illuminated switch and 5A fuse",
  "Installation guide",
];

export const fromGarage = [
  "15mm socket, ideally on an impact driver",
];

/** Instagram comments quoted on hmdperformance.com. */
export const quotes = [
  { text: "Freaking awesome dudes! Wow! A much needed solution that will carve its way as a new standard in the space!", who: "@durrrrtymax" },
  {
    text: "This is exactly what the market needed. The “other” brand is pretty pricey. When I get mine it's going to be hooked up to the Aux switch on my Ram. You guys are going to hit a home run with this🫡",
    who: "@gemcityfireman",
  },
  { text: "That is a crazy difference. Nice work!", who: "@grit.andgears" },
  { text: "I got faith this will go somewhere keep up the work 🔥", who: "@marquez.ervin" },
];

/** HMD's own comparison against a typical vacuum-actuated universal valved muffler kit. */
export const versusVacuum: [string, string, string][] = [
  ["How the valve moves", "12V electric actuator", "Vacuum actuator driven by a separate vacuum pump and control box"],
  ["Control", "Hardwired illuminated switch in the cab", "Wireless key fob remote"],
  ["Extra parts to mount and route", "Wiring harness with 5A fuse", "Vacuum control box, vacuum tubing to each muffler, power adapter"],
  ["Sizes", '4" and 5"', "Varies by brand"],
  ["Mounting", "Band clamps included", "Varies; some kits are weld-in"],
];
