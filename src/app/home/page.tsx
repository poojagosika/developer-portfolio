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
import { Testimonials } from "@/components/home/Testimonials";
import { Footer } from "@/components/home/Footer";
import { SmoothScroll } from "@/components/home/SmoothScroll";
import { SITE } from "@/lib/seo";
import { switzer } from "./fonts";

// Working page for the new design. It lives at /home while it is built,
// and stays out of search results until it replaces the main page.
const DESCRIPTION =
  "Pooja Gosika is the sole engineer at Upivot, building directly with its ex-Amazon founder. She maintains the backend behind 2 live products that 100+ product managers use.";

export const metadata: Metadata = {
  title: "Home",
  description: DESCRIPTION,
  alternates: { canonical: "/home/" },
  // Previews when the link is shared, with the site's share image.
  openGraph: {
    type: "profile",
    url: "/home/",
    siteName: SITE.name,
    title: `Home | ${SITE.name}`,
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
    title: `Home | ${SITE.name}`,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  // Kept out of search results, and so out of the sitemap, until it
  // replaces the main page.
  robots: { index: false, follow: false },
};

// The new design is a black canvas, whatever the site's theme switch says.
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
          <Features />
          <Stats />
          <Focus />
          <Tools />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
