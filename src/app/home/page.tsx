import type { Metadata } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Intro } from "@/components/Intro";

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
      <div className="canvas-black min-h-dvh bg-black text-white">
        <Intro />
        <main className="mx-auto min-h-dvh max-w-5xl px-6 pt-16">
          <h1 className="sr-only">Pooja Gosika</h1>
        </main>
      </div>
    </MotionProvider>
  );
}
