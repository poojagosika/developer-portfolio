import { person } from "@/data/site";

type Live = {
  name: string;
  href: string;
  image: string;
  alt: string;
  meta: string;
};

// Her two live products, from her resume.
const INTERVIEWPREPUP: Live = {
  name: "InterviewPrepUp",
  href: "https://interviewprepup.com",
  image: "/work/interviewprepup.png",
  alt: "InterviewPrepUp: practise with AI interviews and get hired as an AI PM",
  meta: "AI interviewer · Real-time voice · 3,000+ MAANG interviews",
};
const UPIVOT: Live = {
  name: "Upivot",
  href: "https://upivot.in",
  image: "/work/upivot.png",
  alt: "Upivot: the platform behind a PM career program, built by an ex-Amazon senior PM",
  meta: "Sole engineer · 100+ PMs · 37% placement rate",
};

// Her side projects, from her resume.
const ALSO = [
  { name: "High-Performing Thumbnail Finder", meta: "MERN · Built solo" },
  { name: "AutoPublish", meta: "Node.js · Google APIs" },
  { name: "CodeRoutine", meta: "Open source · 180+ commits" },
];

const CARD = "rounded-[14px] border border-white/[0.09] bg-[#0a0a0a]";

// Selected work, after the hero, in the card grid saatvik.space uses for its
// prototypes: an opening card with one big line, then her products, each an
// image over its name, a way in and one line of detail. Two columns on wide
// screens, one on small ones.
export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative z-10 mx-auto w-[min(960px,100%-32px)] pt-6 pb-32"
    >
      <h2 id="work-title" className="sr-only">
        Selected work
      </h2>
      <div className="grid gap-2.5 md:grid-cols-12">
        <div
          className={`${CARD} flex min-h-[300px] flex-col justify-between p-6 md:col-span-6 md:p-8`}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-[14px] leading-[20px]">Selected work</p>
            <Button href="https://ui.deliverwebsite.com">See components</Button>
          </div>
          <p className="mt-16 text-[34px] leading-[38px] tracking-[-0.035em] md:text-[40px] md:leading-[44px]">
            I build it. I ship it. I{" "}
            <mark className="pg-hl pg-hl-draw">keep it running.</mark>
          </p>
        </div>

        <LiveCard project={INTERVIEWPREPUP} className="md:col-span-6" />
        <LiveCard project={UPIVOT} className="md:col-span-7" />

        <div className={`${CARD} flex flex-col p-6 md:col-span-5 md:p-8`}>
          <div className="flex items-center justify-between gap-4">
            <p className="text-[14px] leading-[20px]">Also built</p>
            <Button href={person.links.github}>Open GitHub</Button>
          </div>
          <ul className="mt-auto pt-10">
            {ALSO.map((item) => (
              <li
                key={item.name}
                className="border-t border-white/[0.08] py-3.5 last:pb-0"
              >
                <p className="text-[14px] leading-[20px]">{item.name}</p>
                <p className="mt-0.5 text-[13px] leading-[20px] text-white/50">
                  {item.meta}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function LiveCard({
  project,
  className = "",
}: {
  project: Live;
  className?: string;
}) {
  return (
    <article className={`${CARD} group p-2.5 ${className}`}>
      <a
        href={project.href}
        target="_blank"
        rel="noopener"
        tabIndex={-1}
        className="block overflow-hidden rounded-[6px]"
      >
        <img
          src={project.image}
          alt={project.alt}
          className="aspect-[40/21] w-full object-cover object-top transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </a>
      <div className="px-3.5 pt-4 pb-3">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[14px] leading-[20px]">{project.name}</h3>
          <Button
            href={project.href}
            label={`Open the live site of ${project.name}`}
          >
            Open the live site
          </Button>
        </div>
        <p className="mt-1 text-[13px] leading-[20px] text-white/50">
          {project.meta}
        </p>
      </div>
    </article>
  );
}

function Button({
  href,
  label,
  children,
}: {
  href: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      className="inline-flex h-8 shrink-0 items-center rounded-lg border border-white/[0.14] px-3 text-[13px] leading-none whitespace-nowrap text-white transition-[background-color,border-color] duration-200 hover:border-white/30 hover:bg-white/[0.06]"
    >
      {children}
    </a>
  );
}
