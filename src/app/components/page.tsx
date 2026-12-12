import type { Metadata } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Nav } from "@/components/Nav";
import { Tools } from "@/components/home/Tools";
import { Footer } from "@/components/home/Footer";
import { GardenCard } from "@/components/garden/GardenCard";
import { ITEMS, LIBRARY, docsUrl } from "@/components/garden/data";
import { person } from "@/data/site";
import { SITE } from "@/lib/seo";
import { switzer } from "../home/fonts";

// Components she built for her React library, ui.deliverwebsite.com, laid out
// as a garden: a short intro, then a grid of cards, each with the component
// running in a loop. White page, the hero's column and margins, Switzer and
// the home page's type sizes.
const DESCRIPTION =
  "React components built by Pooja Gosika for her free library, ui.deliverwebsite.com: an x-ray lens, a hold-to-confirm stamp, a rotary dial contact form and more, made with Next.js, Tailwind CSS and Motion.";

export const metadata: Metadata = {
  title: "Components",
  description: DESCRIPTION,
  alternates: { canonical: "/components/" },
  openGraph: {
    type: "website",
    url: "/components/",
    siteName: SITE.name,
    title: `Components | ${SITE.name}`,
    description: DESCRIPTION,
    locale: SITE.locale,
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
    title: `Components | ${SITE.name}`,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

const LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE.url}/components/#page`,
  url: `${SITE.url}/components/`,
  name: `Components | ${SITE.name}`,
  description: DESCRIPTION,
  inLanguage: "en",
  author: {
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: person.name,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: ITEMS.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: it.name,
        description: it.line,
        url: docsUrl(it),
        programmingLanguage: "TypeScript",
        runtimePlatform: "React",
        author: { "@id": `${SITE.url}/#person` },
        video: {
          "@type": "VideoObject",
          name: `${it.name}, running`,
          description: it.line,
          contentUrl: `${SITE.url}/components/${it.slug}.mp4`,
          thumbnailUrl: `${SITE.url}/components/${it.slug}.webp`,
          uploadDate: "2026-12-12",
        },
      },
    })),
  },
};

export default function ComponentsPage() {
  return (
    <MotionProvider>
      <div
        id="top"
        data-nav-tone="light"
        className={`min-h-dvh bg-white text-black ${switzer.className}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }}
        />
        <Nav bar />
        <main className="pg-grid mx-auto px-4 pt-[clamp(96px,14svh,160px)] pb-[clamp(96px,14svh,160px)]">
          <header className="mx-auto max-w-[440px] text-center">
            <h1 className="text-[18px] leading-[24px] font-medium tracking-[-0.01em]">
              Components
            </h1>
            <p className="mt-3 text-[16px] leading-[24px] text-pretty text-black/65">
              React components I built for my free library. Copy any of them
              from{" "}
              <a
                href={LIBRARY}
                target="_blank"
                rel="noopener"
                className="text-black underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
              >
                ui.deliverwebsite.com
              </a>
            </p>
          </header>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14">
            {ITEMS.map((it, i) => (
              <li key={it.slug} className="flex">
                <GardenCard item={it} n={ITEMS.length - i} />
              </li>
            ))}
          </ul>
        </main>
        <Tools />
        <Footer />
      </div>
    </MotionProvider>
  );
}
