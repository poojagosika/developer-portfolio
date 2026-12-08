import { Anek_Telugu } from "next/font/google";

// For "హైదరాబాద్" (Hyderabad, in Telugu) in the hero.
export const telugu = Anek_Telugu({
  subsets: ["telugu"],
  weight: ["400"],
  variable: "--font-telugu",
  display: "swap",
});
