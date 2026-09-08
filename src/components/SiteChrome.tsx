import Link from "next/link";
import { flagshipSpecimen } from "@/domain";
import { Container, PrototypeDisclosure } from "../ui";

const BUILD_YEAR = process.env.NEXT_PUBLIC_BUILD_YEAR ?? "2026";

const primaryLinks = [
  ["Discover", "/discover"],
  ["Tuning lab", "/lab/tuning"],
  ["Rights", "/rights"],
  ["About", "/about"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="prototype-banner">
        Vision prototype — no real recordings, partnerships, sales, or downloads
      </div>
      <Container className="nav">
          <Link className="wordmark" href="/" aria-label="Resonance Archive home">
            <span className="wordmark__signal" aria-hidden="true"><i /><i /><i /></span>
            <span>Resonance<br />Archive</span>
          </Link>
          <nav className="primary-nav" aria-label="Primary navigation">
            {primaryLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link className="nav-cta" href="/submit">Propose an instrument <span aria-hidden="true">↗</span></Link>
      </Container>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div>
            <Link className="wordmark wordmark--footer" href="/" aria-label="Resonance Archive home">
              <span className="wordmark__signal" aria-hidden="true"><i /><i /><i /></span>
              <span>Resonance<br />Archive</span>
            </Link>
            <p className="footer-intro">A concept for rare-instrument libraries with provenance, playable detail, and rights designed in.</p>
          </div>
          <nav aria-label="Explore">
            <b>Explore</b>
            <Link href="/discover">Concept catalog</Link>
            <Link href={`/instruments/${flagshipSpecimen.slug}`}>Synthetic flagship specimen</Link>
            <Link href="/verify">Verify provenance</Link>
            <Link href="/library">Local library</Link>
          </nav>
          <nav aria-label="Project">
            <b>Project</b>
            <Link href="/collaborators">Collaborators</Link>
            <Link href="/pricing">Indicative pricing</Link>
            <Link href="/roadmap">Roadmap</Link>
            <Link href="/manifest">Prototype manifest</Link>
          </nav>
        </div>
        <PrototypeDisclosure compact inverse>
          All people, instruments, institutions, identifiers, metrics, and statements shown in this prototype are synthetic unless explicitly identified otherwise.
        </PrototypeDisclosure>
        <div className="footer-bottom">
          <span>© {BUILD_YEAR} Resonance Archive</span>
          <span>System fonts · no external media · no tracking</span>
        </div>
      </Container>
    </footer>
  );
}
