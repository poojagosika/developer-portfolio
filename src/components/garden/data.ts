// Components from her React library, ui.deliverwebsite.com, each shown as a
// short loop cropped to the part you touch.
export type GardenItem = {
  slug: string;
  family: string;
  familyPath: string;
  name: string;
  line: string;
};

export const LIBRARY = "https://ui.deliverwebsite.com";

export const ITEMS: GardenItem[] = [
  {
    slug: "hold-to-confirm-button-stamp",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "Hold to Confirm",
    line: "Hold the button and a stamp lands on the invoice to approve it",
  },
  {
    slug: "toast-notifications-receipt-printer",
    family: "Interactive",
    familyPath: "interactive-sections",
    name: "Receipt Printer Toasts",
    line: "Each notification prints onto a paper roll with the time on it",
  },
  {
    slug: "rotary-dial-contact-section",
    family: "CTA",
    familyPath: "cta-sections",
    name: "Rotary Dial Contact",
    line: "Dial your number on a rotary phone to get a call back",
  },
  {
    slug: "zipper-announcement-bar",
    family: "Announcement",
    familyPath: "announcement-bars",
    name: "Zipper Bar",
    line: "Unzip the bar to open the announcement",
  },
  {
    slug: "scratch-card-discount-bar",
    family: "Announcement",
    familyPath: "announcement-bars",
    name: "Scratch Card Bar",
    line: "Scratch the silver strip to reveal this week's discount code",
  },
  {
    slug: "pull-cord-roller-blind-bar",
    family: "Announcement",
    familyPath: "announcement-bars",
    name: "Pull Cord Bar",
    line: "Pull the cord and the announcement rolls down like a blind",
  },
];

export const docsUrl = (i: GardenItem) =>
  `${LIBRARY}/components/${i.familyPath}/${i.slug}/`;
