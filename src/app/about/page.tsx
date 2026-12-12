import type { Metadata } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Nav } from "@/components/Nav";
import { Tools } from "@/components/home/Tools";
import { Footer } from "@/components/home/Footer";
import { person } from "@/data/site";
import { SITE } from "@/lib/seo";
import { switzer } from "@/fonts";

// About her, on a white page in the site's design: the hero's column and
// margins, Switzer and the home page's type sizes. Text and photos take
// turns from side to side, one photo per row: a short intro beside a photo,
// a photo beside a longer paragraph, then a list beside a tall photo, and one
// closing line. The copy and photos are placeholders until hers come in.
const DESCRIPTION =
  "About Pooja Gosika, full-stack engineer in Hyderabad, India: how she works and what she has learned along the way.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about/" },
  // Kept out of search results, and the sitemap, until the real copy and
  // photos replace the placeholders.
  robots: { index: false, follow: true },
  openGraph: {
    type: "profile",
    url: "/about/",
    siteName: SITE.name,
    title: `About | ${SITE.name}`,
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
    title: `About | ${SITE.name}`,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

const LD = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE.url}/about/#page`,
  url: `${SITE.url}/about/`,
  name: `About | ${SITE.name}`,
  description: DESCRIPTION,
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: person.name,
    sameAs: [person.links.github, person.links.linkedin, person.links.x],
  },
};

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const ROOMS = [
  {
    lead: "Lorem ipsum",
    text: "dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
  },
  {
    lead: "Ut enim ad minim",
    text: "veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
  },
  {
    lead: "Duis aute irure",
    text: "dolor in reprehenderit in voluptate velit esse cillum dolore.",
  },
  {
    lead: "Excepteur sint",
    text: "occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
  },
  {
    lead: "Nemo enim ipsam",
    text: "voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
];

const body = "text-[16px] leading-[26px] text-pretty text-black/70";

// One photo per row, landscape, filling its half of the column.
function Photo({ src, tall = false }: { src: string; tall?: boolean }) {
  return (
    <img
      src={src}
      alt="Placeholder photo"
      width={800}
      height={tall ? 1000 : 600}
      loading="lazy"
      decoding="async"
      className={`w-full object-cover ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}
    />
  );
}

export default function AboutPage() {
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
          <h1 className="text-center text-[18px] leading-[24px] font-medium tracking-[-0.01em]">
            About Me
          </h1>

          {/* Intro, with two photos on the right. */}
          <section
            aria-label="Intro"
            className="mt-10 grid gap-x-10 gap-y-8 md:mt-14 md:grid-cols-2"
          >
            <div className={`flex flex-col gap-4 ${body}`}>
              <p className="text-black">Lorem ipsum dolor sit amet.</p>
              <p>{LOREM} Ut enim ad minim veniam, quis nostrud exercitation.</p>
            </div>
            <Photo src="/about/intro-1.webp" />
          </section>

          {/* Two photos on the left, a longer paragraph on the right. */}
          <section
            aria-label="How I work"
            className="mt-[clamp(56px,8svh,96px)] grid gap-x-10 gap-y-8 md:grid-cols-2"
          >
            <div className="max-md:order-2">
              <Photo src="/about/craft-1.webp" />
            </div>
            <div className={`flex flex-col gap-4 ${body}`}>
              <p className="text-black">Lorem ipsum dolor sit amet.</p>
              <p>
                {LOREM} Duis aute irure dolor in reprehenderit in voluptate
                velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
                sint occaecat cupidatat non proident.
              </p>
            </div>
          </section>

          {/* A list on the left, a loose collage on the right. */}
          <section
            aria-label="What I learned"
            className="mt-[clamp(56px,8svh,96px)] grid gap-x-10 gap-y-10 md:grid-cols-2"
          >
            <div className={body}>
              <p className="text-black">Lorem ipsum dolor sit amet:</p>
              <ul className="mt-5 flex flex-col gap-4">
                {ROOMS.map((r) => (
                  <li key={r.lead} className="grid grid-cols-[16px_1fr]">
                    <span aria-hidden className="text-black/35">
                      –
                    </span>
                    <span>
                      <span className="font-medium text-black">{r.lead}</span>{" "}
                      {r.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <figure>
              <Photo src="/about/life-1.webp" tall />
              <figcaption className="mt-3 max-w-[300px] text-[12px] leading-[18px] text-black/55">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
              </figcaption>
            </figure>
          </section>

          <p className="mt-[clamp(56px,8svh,96px)] max-w-[480px] text-[18px] leading-[26px] tracking-[-0.01em] text-pretty text-black/70">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,{" "}
            <span className="font-medium text-black">
              sed do eiusmod tempor.
            </span>
          </p>
        </main>
        <Tools />
        <Footer />
      </div>
    </MotionProvider>
  );
}
