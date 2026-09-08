import { Container, PrototypeDisclosure } from "../ui";

const primaryLinks = [
  ["Discover", "/discover"],
  ["Tuning lab", "/lab/tuning"],
  ["Rights", "/rights"],
  ["About", "/about"],
] as const;

export function SiteHeader() {
  return (
    <>
      <div className="prototype-banner">
        Vision prototype — no real recordings, partnerships, sales, or downloads
      </div>
      <header className="site-header">
        <Container className="nav">
          <a className="wordmark" href="/" aria-label="Resonance Archive home">
            <span className="wordmark__signal" aria-hidden="true"><i /><i /><i /></span>
            <span>Resonance<br />Archive</span>
          </a>
          <nav className="primary-nav" aria-label="Primary navigation">
            {primaryLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="nav-cta" href="/submit">Propose an instrument <span aria-hidden="true">↗</span></a>
        </Container>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div>
            <a className="wordmark wordmark--footer" href="/" aria-label="Resonance Archive home">
              <span className="wordmark__signal" aria-hidden="true"><i /><i /><i /></span>
              <span>Resonance<br />Archive</span>
            </a>
            <p className="footer-intro">A concept for rare-instrument libraries with provenance, playable detail, and rights designed in.</p>
          </div>
          <nav aria-label="Explore">
            <b>Explore</b>
            <a href="/discover">Concept catalog</a>
            <a href="/instruments/SYN-KRA-0001">Synthetic flagship specimen</a>
            <a href="/verify">Verify provenance</a>
            <a href="/library">Local library</a>
          </nav>
          <nav aria-label="Project">
            <b>Project</b>
            <a href="/collaborators">Collaborators</a>
            <a href="/pricing">Indicative pricing</a>
            <a href="/roadmap">Roadmap</a>
            <a href="/manifest">Prototype manifest</a>
          </nav>
        </div>
        <PrototypeDisclosure compact inverse>
          All people, instruments, institutions, identifiers, metrics, and statements shown in this prototype are synthetic unless explicitly identified otherwise.
        </PrototypeDisclosure>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Resonance Archive</span>
          <span>System fonts · no external media · no tracking</span>
        </div>
      </Container>
    </footer>
  );
}
