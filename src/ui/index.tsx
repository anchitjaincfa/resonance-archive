import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container ${className}`.trim()}>{children}</div>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "verified" }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <article className={`card ${className}`.trim()}>{children}</article>;
}

export function Button({ children, className = "", tone = "ink", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; tone?: "ink" | "paper" | "quiet" }) {
  return (
    <button className={`button button--${tone} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({ children, href, tone = "ink" }: { children: ReactNode; href: string; tone?: "ink" | "paper" | "quiet" }) {
  return (
    <Link className={`button button--${tone}`} href={href}>
      {children}
    </Link>
  );
}

export function SectionHeader({ eyebrow, title, description, inverse = false, id }: { eyebrow: string; title: string; description?: string; inverse?: boolean; id?: string }) {
  return (
    <header className={`section-header ${inverse ? "section-header--inverse" : ""}`.trim()}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </header>
  );
}

export function PrototypeDisclosure({ children, compact = false, inverse = false }: { children: ReactNode; compact?: boolean; inverse?: boolean }) {
  return (
    <div className={`disclosure ${compact ? "disclosure--compact" : ""} ${inverse ? "disclosure--inverse" : ""}`.trim()} role="note">
      <span className="disclosure__mark" aria-hidden="true">i</span>
      <span>{children}</span>
    </div>
  );
}
