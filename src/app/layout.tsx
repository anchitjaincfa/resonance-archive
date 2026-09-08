import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Resonance Archive", template: "%s · Resonance Archive" },
  description: "A synthetic vision prototype for provenance-aware rare-instrument sample libraries.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div className="bg-stone-950 px-4 py-2 text-center text-xs font-semibold uppercase tracking-widest text-stone-100">
          Vision prototype · synthetic data · no real recordings or partnerships
        </div>
        <header className="border-b border-stone-400/60">
          <nav aria-label="Primary navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-5">
            <Link className="font-serif text-xl font-semibold" href="/">Resonance Archive</Link>
            <div className="flex gap-5 text-sm"><Link href="/discover">Discover</Link><Link href="/rights">Rights</Link><Link href="/pricing">Pricing</Link><Link href="/roadmap">Roadmap</Link></div>
          </nav>
        </header>
        <main id="main-content">{children}</main>
        <footer className="border-t border-stone-400/60 px-6 py-10 text-center text-xs text-stone-600">
          Synthetic M0 foundation. Nothing shown is an offer, recording, partnership, or customer claim.
        </footer>
      </body>
    </html>
  );
}
