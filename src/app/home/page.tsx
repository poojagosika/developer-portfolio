import type { Metadata } from "next";
import { Logo } from "@/components/Logo";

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
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6">
        <Logo size={160} className="text-[var(--primary)]" />
        <h1 className="sr-only">Pooja Gosika</h1>
      </main>
    </div>
  );
}
