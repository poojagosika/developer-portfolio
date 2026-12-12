// Components from her React library, ui.deliverwebsite.com, each shown as a
// short loop recorded from its live preview there. Newest number first.
export type Interaction = "Hover" | "Press" | "Drag";

export type GardenItem = {
  slug: string;
  family: string;
  familyPath: string;
  name: string;
  line: string;
  does: Interaction;
};

export const INTERACTIONS: Interaction[] = ["Hover", "Press", "Drag"];

export const LIBRARY = "https://ui.deliverwebsite.com";

export const ITEMS: GardenItem[] = [
  {
    slug: "x-ray-lens",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "X-Ray Lens",
    line: "A lens follows the cursor and shows a second headline under the first",
    does: "Hover",
  },
  {
    slug: "hold-to-confirm-button-stamp",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "Hold to Confirm",
    line: "Hold the button and a stamp lands on the invoice to approve it",
    does: "Press",
  },
  {
    slug: "before-after",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "Before / After",
    line: "Drag the divider between the same site in 1999 and today",
    does: "Drag",
  },
  {
    slug: "toast-notifications-receipt-printer",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "Receipt Printer Toasts",
    line: "Each notification prints onto a paper roll with the time on it",
    does: "Press",
  },
  {
    slug: "rotary-dial-contact-section",
    family: "CTA",
    familyPath: "cta-sections",
    name: "Rotary Dial Contact",
    line: "Dial your number on a rotary phone to get a call back",
    does: "Drag",
  },
  {
    slug: "pressure-type",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "Pressure Type",
    line: "Headline letters swell from hairline to black as the cursor passes",
    does: "Hover",
  },
  {
    slug: "zipper-announcement-bar",
    family: "Announcement",
    familyPath: "announcement-bars",
    name: "Zipper Bar",
    line: "Unzip the bar to open the announcement",
    does: "Drag",
  },
  {
    slug: "case-deck",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "Case Deck",
    line: "Swipe through results like cards on a table",
    does: "Drag",
  },
  {
    slug: "scratch-card-discount-bar",
    family: "Announcement",
    familyPath: "announcement-bars",
    name: "Scratch Card Bar",
    line: "Scratch the silver strip to reveal this week's discount code",
    does: "Drag",
  },
  {
    slug: "pull-cord-roller-blind-bar",
    family: "Announcement",
    familyPath: "announcement-bars",
    name: "Pull Cord Bar",
    line: "Pull the cord and the announcement rolls down like a blind",
    does: "Drag",
  },
];

export const docsUrl = (i: GardenItem) =>
  `${LIBRARY}/components/${i.familyPath}/${i.slug}/`;
