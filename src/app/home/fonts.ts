import { Anek_Telugu } from "next/font/google";
import localFont from "next/font/local";

// The face for the whole /home page: Switzer, by the Indian Type Foundry
// (Fontshare, free licence), served from this site.
export const switzer = localFont({
  src: [
    { path: "./Switzer-400.woff2", weight: "400", style: "normal" },
    { path: "./Switzer-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

// For "హైదరాబాద్" (Hyderabad, in Telugu) in the hero.
export const telugu = Anek_Telugu({
  subsets: ["telugu"],
  weight: ["400"],
  variable: "--font-telugu",
  display: "swap",
});

// Switzer's variable cut (weights 100 to 900), only for the footer's large
// "Let's Connect", whose letters change weight as the pointer moves.
export const switzerVariable = localFont({
  src: "./Switzer-Variable.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
});
