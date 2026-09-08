import type { ReactNode } from "react";
import { Badge, Container, PrototypeDisclosure } from "@/ui";

export function PageIntro({ eyebrow, title, description, children, inverse = false }: { eyebrow: string; title: string; description: string; children?: ReactNode; inverse?: boolean }) {
  return (
    <section className={`page-intro ${inverse ? "page-intro--inverse" : ""}`.trim()}>
      <Container className="page-intro__grid">
        <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1></div>
        <div><p className="page-intro__lede">{description}</p>{children}</div>
      </Container>
    </section>
  );
}

export function TruthNotice({ children, inverse = false }: { children?: ReactNode; inverse?: boolean }) {
  return <PrototypeDisclosure inverse={inverse}>{children ?? "Vision prototype. All specimens, entities, prices, and metrics on this page are synthetic or illustrative."}</PrototypeDisclosure>;
}

export function SpecimenVisual({ label, tone = "ochre" }: { label: string; tone?: "ochre" | "blue" | "rose" }) {
  return <div className={`surface-visual surface-visual--${tone}`} aria-label={`Abstract data illustration for ${label}`}><span>{label}</span><i aria-hidden="true" /><i aria-hidden="true" /><div className="surface-visual__bars" aria-hidden="true">{[26,64,43,86,58,74,38,91,51,69,32,77].map((height,index)=><b key={index} style={{height:`${height}%`}} />)}</div></div>;
}

export function DefinitionGrid({ items }: { items: ReadonlyArray<readonly [string, ReactNode]> }) {
  return <dl className="definition-grid">{items.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>;
}

export function SurfaceCard({ eyebrow, title, children, href, linkLabel, badge }: { eyebrow?: string; title: string; children: ReactNode; href?: string; linkLabel?: string; badge?: string }) {
  return <article className="surface-card">{eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}{badge ? <Badge>{badge}</Badge> : null}<h2>{title}</h2><div className="surface-card__body">{children}</div>{href && linkLabel ? <a className="text-link" href={href}>{linkLabel} <span aria-hidden="true">→</span></a> : null}</article>;
}

export function StageList({ items }: { items: ReadonlyArray<readonly [string, string, string]> }) {
  return <ol className="stage-list">{items.map(([number,title,description])=><li key={number}><span>{number}</span><div><h2>{title}</h2><p>{description}</p></div></li>)}</ol>;
}
