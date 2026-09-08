import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Resonance Archive — Rare instruments, deeply playable",
    template: "%s · Resonance Archive",
  },
  description:
    "A vision prototype for an ethically built catalog of rare-instrument sample libraries.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
