"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/Logo";
import { contact, person } from "@/data/site";
import { useClock } from "@/lib/useClock";
import { Wordmark } from "./Wordmark";

const ease = [0.22, 1, 0.36, 1] as const;
// How long each link stays highlighted before the next one.
const HOLD = 3600;

// GitHub and X marks from Simple Icons (CC0), 24×24 viewBox.
const GITHUB =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
const X =
  "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z";

function Mark({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-3 fill-white" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

// The head of each preview card: her photo, her name and a line under it.
function Who({ line }: { line: string }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/pooja.jpg"
        alt=""
        width={40}
        height={40}
        loading="lazy"
        className="size-10 rounded-full object-cover"
      />
      <div>
        <p className="text-[14px] leading-[20px] text-white">{person.name}</p>
        <p className="text-[12px] leading-[18px] text-white/55">{line}</p>
      </div>
    </div>
  );
}

type Item = {
  label: string;
  href: string;
  site: string;
  icon: ReactNode;
  body: ReactNode;
};

// Where to find her, each with a small preview of what the link opens.
const ITEMS: Item[] = [
  {
    label: "GitHub",
    href: person.links.github,
    site: "github.com/poojagosika",
    icon: <Mark path={GITHUB} />,
    body: (
      <>
        <Who line="@poojagosika" />
        <p className="mt-4 text-[12px] leading-[18px] text-white/70">
          Full-stack engineer. Core contributor to CodeRoutine with 180+
          commits.
        </p>
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: person.links.linkedin,
    site: "linkedin.com/in/poojagosika",
    icon: (
      <span className="flex size-3 items-center justify-center rounded-[2px] bg-white text-[8px] leading-none font-medium text-black">
        in
      </span>
    ),
    body: (
      <>
        <Who line="Lead Software Engineer at Upivot" />
        <p className="mt-4 text-[12px] leading-[18px] text-white/70">
          Hyderabad, India. Backend, AI and cloud for 2 live products.
        </p>
      </>
    ),
  },
  {
    label: "X",
    href: person.links.x,
    site: "x.com/0xPoojaDev",
    icon: <Mark path={X} />,
    body: (
      <>
        <Who line="@0xPoojaDev" />
        <p className="mt-4 text-[12px] leading-[18px] text-white/70">
          Notes on what I build and ship.
        </p>
      </>
    ),
  },
  {
    label: "Email",
    href: `mailto:${person.email}`,
    site: person.email,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-3 fill-none stroke-white stroke-2"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M3 6l9 7 9-7" />
      </svg>
    ),
    body: (
      <>
        <Who line={person.email} />
        <p className="mt-4 text-[12px] leading-[18px] text-white/70">
          Every message notifies me right away. I reply within 8 hours.
        </p>
      </>
    ),
  },
  {
    label: "Resume",
    href: "/resume/",
    site: "poojagosika.com/resume",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-3 fill-none stroke-white stroke-2"
        aria-hidden="true"
      >
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M9 12h6M9 16h6" />
      </svg>
    ),
    body: (
      <>
        <Who line="Full-Stack Engineer" />
        <p className="mt-4 text-[12px] leading-[18px] text-white/70">
          3+ years. Upivot, InterviewPrepUp and Accenture.
        </p>
      </>
    ),
  },
];

// The email field on the right of the footer: one address and a send
// button, posted through Web3Forms (the same form service as the contact
// form on the main page), so the message lands in her inbox.
function SayHello() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    // Hidden field that only bots fill in.
    if (fields.get("company")) return;
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: contact.web3formsKey,
          subject: "Someone wants to connect",
          email: fields.get("email"),
          message: `${fields.get("email")} left their email in the portfolio footer.`,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form onSubmit={onSubmit} className="mt-6">
      <label className="flex items-center gap-3 border-b border-white/40 pb-2 focus-within:border-[#ef8a22]">
        <span className="sr-only">Your email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Your email"
          className="min-w-0 flex-1 bg-transparent text-[14px] leading-[20px] text-white placeholder:text-white/50 focus:outline-none"
        />
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 text-[14px] leading-[20px] text-white transition-colors hover:text-[#f8b24b] disabled:opacity-50"
        >
          [ {status === "sending" ? "Sending" : "Send"} ]
        </button>
      </label>
      <p
        aria-live="polite"
        className="mt-3 text-[12px] leading-[18px] text-white/60"
      >
        {status === "sent"
          ? "Thanks. I'll write back within 8 hours."
          : status === "error"
            ? "That didn't go through. Try email instead."
            : "Leave your email and I'll write back within 8 hours."}
      </p>
    </form>
  );
}

// The footer, on black, in two parts. First the ruler and "Let's Connect"
// across the full width. Then, on the same side margins: her mark and name
// with a preview card, her links in brackets, and an email field; and a last
// row with the copyright, the resume and her local time. The links take
// turns: the current one turns orange with a line that fills as a timer, and
// the card shows where it goes. Hovering or focusing a link holds it.
export function Footer() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const time = useClock(person.home.timeZone);
  const year = new Date().getFullYear();

  useEffect(() => {
    if (reduce || held) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % ITEMS.length), HOLD);
    return () => clearTimeout(id);
  }, [active, held, reduce]);

  const item = ITEMS[active];
  const hold = (i: number) => {
    setActive(i);
    setHeld(true);
  };

  return (
    <footer data-nav-tone="dark" className="relative z-10 bg-black text-white">
      <div className="pg-nav-bar mx-auto max-w-[1448px] pt-[clamp(96px,14svh,160px)]">
        <Wordmark />
      </div>

      <div className="pg-nav-bar mx-auto mt-[clamp(48px,7vw,96px)] max-w-[1448px] pb-8">
        <div className="grid gap-12 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-6">
          <div>
            <a
              href="#top"
              className="flex items-center gap-3"
              aria-label={`${person.name}, back to the top`}
            >
              <Logo size={20} />
              <span className="text-[18px] leading-[24px] tracking-[-0.01em]">
                {person.name}
              </span>
            </a>
            {/* The preview of the current link. */}
            <div className="relative mt-6 h-[156px] w-full max-w-[300px] overflow-hidden border border-white/10 bg-[#0b0b0b]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.a
                  key={item.label}
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener" }
                    : {})}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease }}
                  className="absolute inset-0 flex flex-col p-4"
                  aria-label={`${item.label}: ${item.site}`}
                >
                  <span className="flex items-center gap-2 text-[12px] leading-[18px] text-white/55">
                    {item.icon}
                    {item.site}
                  </span>
                  <span className="mt-4 block">{item.body}</span>
                </motion.a>
              </AnimatePresence>
            </div>
          </div>

          <div>
            <h2 className="text-[14px] leading-[20px] text-[#f8b24b]">
              Contact
            </h2>
            <ul
              className="mt-6 flex flex-col gap-2 text-[12px] leading-[18px]"
              onPointerLeave={() => setHeld(false)}
            >
              {ITEMS.map((it, i) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    {...(it.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                    onPointerEnter={() => hold(i)}
                    onFocus={() => hold(i)}
                    onBlur={() => setHeld(false)}
                    className={`relative inline-flex gap-2 pb-0.5 transition-colors ${
                      i === active
                        ? "text-white"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <span className={i === active ? "text-[#ef8a22]" : ""}>
                      [
                    </span>
                    {it.label === "Email" ? person.email : it.label}
                    <span className={i === active ? "text-[#ef8a22]" : ""}>
                      ]
                    </span>
                    {i === active && !reduce && (
                      <motion.span
                        key={`${active}-${held}`}
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-px origin-left bg-[#ef8a22]"
                        initial={{ scaleX: held ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: held ? 0 : HOLD / 1000,
                          ease: "linear",
                        }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[14px] leading-[20px] text-[#f8b24b]">
              Say hello
            </h2>
            <SayHello />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 text-[12px] leading-[18px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {person.name}
          </p>
          <a href="/resume/" className="transition-colors hover:text-white">
            Resume
          </a>
          <p>
            Hyderabad, India{" "}
            <time suppressHydrationWarning className="text-white">
              {time || "--:--"}
            </time>
          </p>
        </div>
      </div>
    </footer>
  );
}
