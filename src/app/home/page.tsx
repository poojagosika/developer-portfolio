import type { Metadata } from "next";

// Working page for the new design. It lives at /home while it is built,
// and stays out of search results until it replaces the main page.
export const metadata: Metadata = {
  title: "Home",
  alternates: { canonical: "/home" },
  robots: { index: false, follow: false },
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-20">
      <main className="flex min-h-dvh flex-col justify-center gap-2">
        <h1 className="text-2xl font-semibold text-[var(--primary)]">
          Pooja Gosika
        </h1>
        <p className="text-[var(--fg)] opacity-60">Full-Stack Engineer</p>
      </main>
    </div>
  );
}
