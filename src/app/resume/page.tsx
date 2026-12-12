import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Nav } from "@/components/Nav";
import { CtaButton } from "@/components/ui/CtaButton";
import { person } from "@/data/site";
import { SITE } from "@/lib/seo";
import { switzer } from "../home/fonts";

// Her resume as a page, in the same design as /home: the black canvas, the
// hero's column and margins, Switzer, 12px labels and outlined pills. The
// words are the ones on her PDF, which can still be downloaded.
const DESCRIPTION =
  "Resume of Pooja Gosika, full-stack engineer with 3+ years of experience. Sole engineer at Upivot, owning the backend behind 2 live products used by 100+ product managers.";

const PDF = "/Pooja_Gosika_Resume.pdf";

export const metadata: Metadata = {
  title: "Resume",
  description: DESCRIPTION,
  alternates: { canonical: "/resume/" },
  openGraph: {
    type: "profile",
    url: "/resume/",
    siteName: SITE.name,
    title: `Resume | ${SITE.name}`,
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
    title: `Resume | ${SITE.name}`,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

// Structured data: this page is the resume of the person the site is about.
const LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE.url}/resume/#page`,
  url: `${SITE.url}/resume/`,
  name: `Resume | ${SITE.name}`,
  description: DESCRIPTION,
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: person.name,
    jobTitle: "Full-Stack Engineer",
    worksFor: [
      { "@type": "Organization", name: "Upivot", url: "https://upivot.in" },
      {
        "@type": "Organization",
        name: "InterviewPrepUp",
        url: "https://interviewprepup.com",
      },
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Sphoorthy Engineering College, JNTU Hyderabad",
    },
    knowsAbout: [
      "Node.js",
      "React",
      "Next.js",
      "TypeScript",
      "WebSockets",
      "OpenAI API",
      "LangChain",
      "AWS",
      "Docker",
      "GitHub Actions",
    ],
    knowsLanguage: ["English", "Telugu", "Hindi"],
    sameAs: [person.links.github, person.links.linkedin, person.links.x],
  },
};

// Text with **marked** words set in full white, as the PDF sets them in bold.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className="font-medium text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

const ROLES = [
  {
    title: "Lead Software Engineer",
    company: "Upivot",
    url: "https://upivot.in",
    dates: "Mar 2026 – Present",
    points: [
      "Built the whole backend as the only engineer, reporting directly to the founder, Abhik, for a mentorship dashboard with a **37% placement rate**.",
      "Moved the community off Skool onto our own portal, now used by **100+ product managers**.",
      "Built the Loop Chat backend: real-time in-app messaging over **WebSockets**, with every message pushed to WhatsApp through a **WhatsApp API** webhook.",
      "Synced live sessions with the **Zoom** and **Google Calendar** APIs: **zero manual work** for every session.",
      "Instrumented **PostHog** events (clicks, scroll depth, video watch time) in the dashboard, so the team could **settle refund requests with data**.",
      "Linked the **Synamate** lead parameters to the **Meta** events for our new Meta funnel, which lifted booking match quality from **5.4 to 8.1 in 2 days**.",
      "Built **Razorpay** payments with GST receipts and invoices, powering **12% revenue growth** over last year.",
      "Built video streaming (**HLS on S3**) with **Whisper** transcripts.",
      "Shipped with **GitHub Actions**, **Docker** and **AWS ECS**, secured with short-lived credentials, rate limits and input checks.",
    ],
  },
  {
    title: "Lead Software Engineer",
    company: "InterviewPrepUp",
    url: "https://interviewprepup.com",
    dates: "Mar 2026 – Present",
    points: [
      "Launched Upivot's AI interviewer for PM roles that asks follow-ups and scores 5 competencies, built on **3,000+ real MAANG interviews**.",
      "Feedback quotes the candidate's own words, and structured **OpenAI** and **LangChain** outputs keep scores consistent across sessions.",
      "Built real-time voice answers: browser audio streamed over **WebSockets** to a **Node.js** service, transcribed **every 2 seconds**.",
      "Added resume parsing, PDF reports, Google sign-in and **Razorpay**.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Accenture",
    url: "https://www.accenture.com",
    dates: "Nov 2023 – Mar 2026",
    points: [
      "Built **Salesforce** apps with **Apex** and **Lightning** for enterprise clients.",
    ],
  },
];

const PROJECTS = [
  {
    name: "High-Performing Thumbnail Finder",
    stack: "MERN",
    text: "Finds the top 5 performing thumbnails and keywords for any video. Built solo.",
  },
  {
    name: "AutoPublish",
    stack: "Node.js, Google APIs",
    text: "Publishes YouTube videos from Google Drive on a Google Sheets schedule.",
  },
  {
    name: "CodeRoutine",
    stack: "Open source, MERN",
    text: "Core contributor with **180+ commits**. Redesigned hiring and onboarding.",
  },
];

const SKILLS = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Framer Motion",
      "Three.js",
    ],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "REST APIs", "WebSockets"],
  },
  { group: "AI", items: ["OpenAI API", "Claude API", "LangChain", "Whisper"] },
  {
    group: "Cloud",
    items: ["AWS", "Docker", "GitHub Actions", "CI/CD", "Vercel"],
  },
  {
    group: "Data and APIs",
    items: ["MongoDB", "MySQL", "Razorpay", "Zoom API", "PostHog"],
  },
];

const LANGUAGES = [
  { name: "English", level: "Fluent" },
  { name: "Telugu", level: "Native" },
  { name: "Hindi", level: "Fluent" },
];

const CONTACT = [
  { label: "poojagosika.com", href: "/" },
  { label: "github.com/poojagosika", href: person.links.github },
  { label: "linkedin.com/in/poojagosika", href: person.links.linkedin },
  { label: person.email, href: `mailto:${person.email}` },
];

function Section({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-label={title}
      className={`border-t border-white/10 pt-6 ${className}`}
    >
      <h2 className="text-[12px] leading-[18px] text-white/50">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-white/25 px-2.5 text-[12px] leading-[22px] whitespace-nowrap text-white/70">
      {children}
    </li>
  );
}

export default function ResumePage() {
  return (
    <MotionProvider>
      <div
        className={`canvas-black min-h-dvh bg-black text-white ${switzer.className}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }}
        />
        <Nav />
        <main className="pg-grid mx-auto px-4 pt-[clamp(96px,14svh,160px)] pb-[clamp(96px,14svh,160px)]">
          {/* The head: name and role, how to reach her, and the PDF. */}
          <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-[32px] leading-[36px] font-medium tracking-[-0.03em] md:text-[44px] md:leading-[48px]">
                {person.name}
              </h1>
              <p className="mt-2 text-[16px] leading-[22px] text-white/55">
                Full-Stack Engineer
              </p>
            </div>
            <CtaButton href={PDF} external>
              Download PDF
            </CtaButton>
          </header>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[12px] leading-[18px]">
            {CONTACT.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener" }
                    : {})}
                  className="text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-x-4 gap-y-10 md:grid-cols-6">
            <div className="flex flex-col gap-10 md:col-span-4">
              <Section title="Summary">
                <p className="text-[16px] leading-[24px] text-pretty text-white/70">
                  <Rich text="Full-stack engineer with 3+ years of experience. Sole engineer at Upivot, working directly with the founder, an ex-Amazon Senior PM. I own the backend behind 2 live products used by 100+ product managers, helping **grow revenue 12% over last year**." />
                </p>
              </Section>

              <Section title="Experience">
                <ol className="flex flex-col gap-10">
                  {ROLES.map((r) => (
                    <li key={r.company}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-[16px] leading-[22px] font-medium">
                          {r.title},{" "}
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener"
                            className="underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                          >
                            {r.company}
                          </a>
                        </h3>
                        <p className="text-[12px] leading-[18px] text-white/50">
                          {r.dates}
                        </p>
                      </div>
                      <ul className="mt-3 flex flex-col gap-2">
                        {r.points.map((pt) => (
                          <li
                            key={pt}
                            className="grid grid-cols-[16px_1fr] text-[14px] leading-[21px] text-white/65"
                          >
                            <span aria-hidden className="text-white/35">
                              –
                            </span>
                            <span>
                              <Rich text={pt} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section title="Projects">
                <ul className="flex flex-col gap-5">
                  {PROJECTS.map((p) => (
                    <li key={p.name}>
                      <h3 className="text-[16px] leading-[22px] font-medium">
                        {p.name}{" "}
                        <span className="text-[12px] font-normal text-white/50">
                          · {p.stack}
                        </span>
                      </h3>
                      <p className="mt-1 text-[14px] leading-[21px] text-white/65">
                        <Rich text={p.text} />
                      </p>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>

            <aside className="flex flex-col gap-10 md:col-span-2">
              <Section title="Strengths">
                <p className="text-[14px] leading-[21px] text-white/65">
                  1 engineer, 2 live products: frontend, backend, AI and cloud.
                  100+ product managers rely on the platform I built and worked
                  on. I track logs and fix issues before users raise them. Event
                  analytics on clicks, scroll depth and watch time settle
                  refunds.
                </p>
              </Section>

              <Section title="Skills">
                <div className="flex flex-col gap-5">
                  {SKILLS.map((g) => (
                    <div key={g.group}>
                      <h3 className="text-[14px] leading-[20px]">{g.group}</h3>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {g.items.map((it) => (
                          <Pill key={it}>{it}</Pill>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="Education and certifications">
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-[14px] leading-[20px] font-medium">
                      B.Tech, Electronics and Communication Engineering
                    </h3>
                    <p className="mt-1 text-[12px] leading-[18px] text-white/50">
                      Sphoorthy Engineering College, JNTU Hyderabad · 2018 –
                      2022
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[14px] leading-[20px] font-medium">
                      Cybersecurity
                    </h3>
                    <p className="mt-1 text-[12px] leading-[18px] text-white/50">
                      Cisco Networking Academy
                    </p>
                  </div>
                </div>
              </Section>

              <Section title="Languages">
                <dl className="grid grid-cols-3 gap-4">
                  {LANGUAGES.map((l) => (
                    <div key={l.name}>
                      <dt className="text-[14px] leading-[20px]">{l.name}</dt>
                      <dd className="text-[12px] leading-[18px] text-white/50">
                        {l.level}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Section>
            </aside>
          </div>
        </main>
      </div>
    </MotionProvider>
  );
}
