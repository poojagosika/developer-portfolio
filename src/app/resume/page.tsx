import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Nav } from "@/components/Nav";
import { person } from "@/data/site";
import { SITE } from "@/lib/seo";
import { switzer } from "../home/fonts";

// Her resume as a page, in the same design as /home: the black canvas, the
// hero's column and margins, Switzer and the home page's type sizes. Laid out
// like a printed CV: a head with her name large on the left and the summary
// and key facts on the right, then numbered sections whose rows run across
// the column under a hairline. The words are the ones on her PDF, which can
// still be downloaded.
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

// A section: a small numbered label, then its rows.
function Section({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={title} className="mt-[clamp(72px,10svh,120px)]">
      <h2 className="text-[12px] leading-[18px] text-white/50">
        {title} / {String(n).padStart(2, "0")}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

// One row: a hairline across the column, a number on the left, then the
// main part and the details in a 12-column grid. The current role carries a
// small orange tag at the end of its line.
function Row({
  i,
  main,
  children,
  current = false,
}: {
  i: number;
  main: ReactNode;
  children: ReactNode;
  current?: boolean;
}) {
  return (
    <li className="relative border-t border-white/15 pt-6 pb-10">
      {current && (
        <span className="absolute -top-[9px] right-0 bg-black pl-3 text-[12px] leading-[18px] text-[#f8b24b]">
          Current
        </span>
      )}
      <div className="grid gap-x-4 gap-y-4 md:grid-cols-12">
        <span className="text-[12px] leading-[18px] text-white/40 md:col-span-1">
          {String(i + 1).padStart(2, "0")}
        </span>
        <div className="md:col-span-4">{main}</div>
        <div className="md:col-span-7">{children}</div>
      </div>
    </li>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-white/25 px-2.5 text-[12px] leading-[22px] whitespace-nowrap text-white/70">
      {children}
    </li>
  );
}

const FACTS = [
  { label: "Experience", value: "3+ years" },
  { label: "Focus", value: "Backend, AI and cloud" },
  { label: "Based in", value: "Hyderabad, India" },
  {
    label: "Languages",
    value: LANGUAGES.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(
      ", ",
    ),
  },
];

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
        <main className="pg-grid mx-auto px-4 pt-[clamp(96px,14svh,160px)] pb-10">
          {/* The top line: what this is, and the PDF. */}
          <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-[12px] leading-[18px]">
            <p className="text-white/50">
              Resume <span className="text-[#ef8a22]">·</span> 2026
            </p>
            <a
              href={PDF}
              target="_blank"
              rel="noopener"
              className="text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Download PDF ↓
            </a>
          </div>

          {/* The head: name and role on the left, summary and facts on the right. */}
          <header className="mt-12 grid gap-x-4 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <h1 className="text-[clamp(40px,5vw,56px)] leading-[0.95] tracking-[-0.03em]">
                Pooja
                <br />
                Gosika<span className="text-[#ef8a22]">.</span>
              </h1>
              <p className="mt-4 text-[16px] leading-[22px] text-white/55">
                Full-Stack Engineer
              </p>
            </div>
            <div className="md:col-span-6">
              <p className="text-[16px] leading-[24px] text-pretty text-white/70">
                <Rich text="Full-stack engineer with 3+ years of experience. Sole engineer at Upivot, working directly with the founder, an ex-Amazon Senior PM. I own the backend behind 2 live products used by 100+ product managers, helping **grow revenue 12% over last year**." />
              </p>
              <dl className="mt-8 border-t border-white/15">
                {FACTS.map((f) => (
                  <div
                    key={f.label}
                    className="grid grid-cols-[96px_1fr] gap-4 border-b border-white/15 py-3 text-[12px] leading-[18px]"
                  >
                    <dt className="text-white/50">{f.label}</dt>
                    <dd className="text-white/85">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </header>

          <Section n={1} title="Experience">
            <ol>
              {ROLES.map((r, i) => (
                <Row
                  key={r.company}
                  i={i}
                  current={r.dates.endsWith("Present")}
                  main={
                    <>
                      <h3 className="text-[22px] leading-[28px] tracking-[-0.02em]">
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener"
                          className="transition-colors hover:text-[#f8b24b]"
                        >
                          {r.company}
                        </a>
                      </h3>
                      <p className="mt-1 text-[12px] leading-[18px] text-[#f8b24b]">
                        {r.title}
                      </p>
                      <p className="mt-3 text-[12px] leading-[18px] text-white/50">
                        {r.dates}
                      </p>
                    </>
                  }
                >
                  <ul className="flex flex-col gap-2">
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
                </Row>
              ))}
            </ol>
          </Section>

          <Section n={2} title="Projects">
            <ol>
              {PROJECTS.map((p, i) => (
                <Row
                  key={p.name}
                  i={i}
                  main={
                    <>
                      <h3 className="text-[22px] leading-[28px] tracking-[-0.02em]">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-[12px] leading-[18px] text-[#f8b24b]">
                        {p.stack}
                      </p>
                    </>
                  }
                >
                  <p className="text-[14px] leading-[21px] text-white/65">
                    <Rich text={p.text} />
                  </p>
                </Row>
              ))}
            </ol>
          </Section>

          <Section n={3} title="Skills">
            <ol>
              {SKILLS.map((g, i) => (
                <Row
                  key={g.group}
                  i={i}
                  main={
                    <h3 className="text-[16px] leading-[22px]">{g.group}</h3>
                  }
                >
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <Pill key={it}>{it}</Pill>
                    ))}
                  </ul>
                </Row>
              ))}
            </ol>
          </Section>

          <Section n={4} title="Strengths">
            <div className="grid gap-x-4 border-t border-white/15 pt-6 md:grid-cols-12">
              <p className="text-[16px] leading-[24px] text-pretty text-white/70 md:col-span-7 md:col-start-6">
                1 engineer, 2 live products: frontend, backend, AI and cloud.
                100+ product managers rely on the platform I built and worked
                on. I track logs and fix issues before users raise them. Event
                analytics on clicks, scroll depth and watch time settle refunds.
              </p>
            </div>
          </Section>

          <Section n={5} title="Education">
            <div className="grid gap-x-4 border-t border-white/15 pt-10 md:grid-cols-12">
              <div className="md:col-span-8 md:col-start-5">
                <h3 className="text-[clamp(40px,5vw,56px)] leading-[1.05] tracking-[-0.03em] text-balance">
                  B.Tech
                  <br />
                  <span className="text-[#f8b24b]">
                    Electronics and Communication Engineering
                  </span>
                </h3>
                <p className="mt-6 text-[14px] leading-[21px] text-white/70">
                  Sphoorthy Engineering College, JNTU Hyderabad
                </p>
                <p className="mt-1 text-[12px] leading-[18px] text-white/50">
                  2018 – 2022
                </p>
                <p className="mt-8 text-[14px] leading-[21px] text-white/70">
                  Cybersecurity
                </p>
                <p className="mt-1 text-[12px] leading-[18px] text-white/50">
                  Cisco Networking Academy, certification
                </p>
              </div>
            </div>
          </Section>

          {/* The last line: her name, and how to reach her. */}
          <footer className="mt-[clamp(72px,10svh,120px)] flex flex-col gap-3 border-t border-white/15 pt-6 text-[12px] leading-[18px] md:flex-row md:items-center md:justify-between">
            <p className="text-white/50">{person.name}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {CONTACT.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </footer>
        </main>
      </div>
    </MotionProvider>
  );
}
