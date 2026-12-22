// Copy shared across pages. Facts from hmdperformance.com, December 21, 2026.

export interface Faq {
  q: string;
  a: string[];
  /** Shown on the install page and product pages. */
  install?: boolean;
}

export const faqs: Faq[] = [
  {
    q: "How loud is it open vs closed?",
    a: [
      "Closed is noticeably quieter, and open gives a deeper, louder note. The exact difference depends on your truck and the rest of your exhaust.",
    ],
  },
  {
    q: "Is it street legal?",
    a: [
      "HMD variable mufflers are sold for off-highway, closed-course and competition use only. They are not for use on vehicles operated on public roads, and they are not legal for use on public roads in California.",
      "Exhaust, emissions and noise laws vary by state. You're responsible for checking yours before you install.",
    ],
  },
  {
    q: "Will this void my truck's warranty?",
    a: [
      "Aftermarket exhaust modifications can affect powertrain warranty coverage. Check with your dealer if you're under warranty.",
      "The federal Magnuson-Moss Warranty Act protects you in some cases: the dealer has to show the modification caused the failure.",
    ],
  },
  {
    q: "Do I need a tuner or extra modules?",
    a: ["No. Flip the switch to open the valve, flip it back to close it. There's nothing to program."],
  },
  {
    q: "Can I cancel a pre-order?",
    a: ["Yes, any time before it ships. Email us with your order number. Once it has shipped, the return policy applies."],
  },
  {
    q: "What if it doesn't fit my truck?",
    a: [
      "Ask us before you order and we'll check your setup. Returns are accepted within 30 days of delivery if the muffler is unused, uninstalled and in its original packaging; you pay return shipping unless we made a mistake.",
      "A muffler that has been installed, test-fitted, welded or heat-cycled can't be returned, so test-fit with the clamps loose and check everything before you weld.",
    ],
  },
  {
    q: "What if it arrives damaged?",
    a: ["Take photos of the box and the part and email us within 48 hours of delivery with your order number. If approved, we'll repair, replace or refund it."],
  },
  {
    q: "The valve doesn't click when I flip the switch",
    a: [
      "Check power first: put a multimeter on the harness leads with the switch in the open position.",
      "If you have 12V at the connector but no movement, the actuator may be stiff from shipping. Run the switch back and forth 10–15 times to free it. Still nothing? Email us with your order number.",
    ],
    install: true,
  },
  {
    q: "There's a rattle in closed mode",
    a: [
      "Usually the band clamps aren't fully seated. Loosen them, reseat the muffler so each clamp grips clean stainless (not heat-tinted weld), and re-tighten.",
    ],
    install: true,
  },
  {
    q: "I hear drone in the cab even with the valve closed",
    a: [
      "Drone happens when your exhaust resonates at cruising RPM. Adding a resonator upstream of the muffler fixes it without changing the open-mode sound.",
    ],
    install: true,
  },
];

export interface Step {
  title: string;
  body: string;
}

export const installSteps: Step[] = [
  {
    title: "Prep your truck",
    body: "Park on level ground, set the parking brake, and let the exhaust cool completely. If your truck sits low, put it on jack stands for clearance.",
  },
  {
    title: "Mark and cut your existing exhaust",
    body: "Measure the muffler's length, mark your cut points on the existing pipe, and cut with a cutoff wheel or Sawzall. Deburr the pipe ends so the clamps seat clean.",
  },
  {
    title: "Test fit the muffler",
    body: "Slide it into place with the band clamps loose and check that the inlet and outlet line up. The actuator must face up and stay reachable, not hang down or sit against the chassis. On the 5\", double-check pipe diameter before tightening.",
  },
  {
    title: "Tighten the clamps",
    body: "Tighten the band clamps with a 15mm socket (an impact driver makes it quick). Don't over-tighten; stainless deforms. Once fitment is confirmed, tack weld the clamps.",
  },
  {
    title: "Run the wiring harness",
    body: "Route the harness from the valve up to the cab, away from heat, moving parts and sharp edges. Zip-tie it every 12 inches.",
  },
  {
    title: "Mount the toggle switch",
    body: "Pick a spot you can reach without looking: center console, a dash blank or an aftermarket switch panel. Mount the switch and connect the harness.",
  },
  {
    title: "Wire to power",
    body: "Black wire to chassis ground or the negative battery terminal. Red wire to switched 12V ignition power. Make sure the inline fuse is seated.",
  },
  {
    title: "Test it",
    body: "Start the engine and flip the toggle. You should hear and feel the valve click. Run the truck in both modes, then button everything up.",
  },
];

export const inTheBox = [
  "Variable muffler (4\" or 5\")",
  "2 stainless band clamps",
  "Wiring harness with illuminated toggle switch and 5A fuse",
  "Installation guide",
];

export const fromGarage = [
  "Cutoff wheel or Sawzall",
  "Welder for tack welding the clamps (highly recommended)",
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
  ["Control", "Hardwired illuminated toggle switch in the cab", "Wireless key fob remote"],
  ["Extra parts to mount and route", "Wiring harness with 5A fuse", "Vacuum control box, vacuum tubing to each muffler, power adapter"],
  ["Sizes", '4" and 5"', "Varies by brand"],
  ["Mounting", "Band clamps included (tack weld recommended)", "Varies; some kits are weld-in"],
];
