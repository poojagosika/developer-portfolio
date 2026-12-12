import type { Metadata } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Intro } from "@/components/Intro";
import { FirstScreen } from "@/components/home/FirstScreen";
import { Hero } from "@/components/home/Hero";
import { Logos } from "@/components/home/Logos";
import { Band } from "@/components/home/Band";
import { Features } from "@/components/home/Features";
import { Focus } from "@/components/home/Focus";
import { Projects } from "@/components/home/Projects";
import { Stats } from "@/components/home/Stats";
import { Tools } from "@/components/home/Tools";
import { Footer } from "@/components/home/Footer";
import { SmoothScroll } from "@/components/home/SmoothScroll";
import { SITE } from "@/lib/seo";
import { switzer } from "@/fonts";

// The home page. Title, share image and the profile's structured data come
// from the root layout; this sets the page's own description and address.
const DESCRIPTION =
  "Pooja Gosika is the sole engineer at Upivot, building directly with its ex-Amazon founder. She maintains the backend behind 2 live products that 100+ product managers use.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  // Previews when the link is shared, with the site's share image.
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: DESCRIPTION,
    locale: SITE.locale,
    firstName: "Pooja",
    lastName: "Gosika",
    username: "poojagosika",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Pooja Gosika, Lead Software Engineer. I build AI products end-to-end.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitter,
    creator: SITE.twitter,
    title: SITE.title,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

// A black canvas, whatever the site's theme switch says.
export default function HomePage() {
  return (
    <MotionProvider>
      <div
        id="top"
        className={`canvas-black min-h-dvh bg-black text-white ${switzer.className}`}
      >
        <SmoothScroll />
        <Intro />
        <main className="relative">
          {/* The first screen: the hero, with the logos at its foot, sized so
              at least the top tenth of the work shows below it. */}
          <FirstScreen>
            <Hero />
            <Logos />
          </FirstScreen>
          <Projects />
          <Band />
          <Features part="first" />
          <Stats />
          <Features part="rest" />
          <Focus />
          <Tools />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
