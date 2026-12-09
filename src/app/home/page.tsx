import type { Metadata } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Intro } from "@/components/Intro";
import { Hero } from "@/components/home/Hero";
import { Logos } from "@/components/home/Logos";
import { Projects } from "@/components/home/Projects";
import { switzer } from "./fonts";

// Working page for the new design. It lives at /home while it is built,
// and stays out of search results until it replaces the main page.
export const metadata: Metadata = {
  title: "Home",
  alternates: { canonical: "/home/" },
  robots: { index: false, follow: false },
};

// The new design is a black canvas, whatever the site's theme switch says.
export default function HomePage() {
  return (
    <MotionProvider>
      <div
        className={`canvas-black min-h-dvh bg-black text-white ${switzer.className}`}
      >
        <Intro />
        <main className="relative">
          <Hero />
          <Logos />
          <Projects />
        </main>
      </div>
    </MotionProvider>
  );
}
