import Link from "next/link";

type RoutePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function RoutePlaceholder({ eyebrow, title, description }: RoutePlaceholderProps) {
  return (
    <section className="mx-auto min-h-[70vh] max-w-5xl px-6 py-20 sm:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-700">{eyebrow}</p>
      <p className="mt-5 w-fit border border-amber-800 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-950">
        Scaffold — not built in M0
      </p>
      <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-none tracking-tight sm:text-7xl">{title}</h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-700">{description}</p>
      <div className="mt-10 border-l-2 border-amber-600 bg-white/50 p-5 text-sm leading-6 text-stone-700">
        Vision prototype. All specimens, people, institutions, metrics, and commercial activity are synthetic unless explicitly stated otherwise.
      </div>
      <Link className="mt-10 inline-block border-b border-stone-900 pb-1 text-sm font-semibold" href="/manifest">
        Review what is built
      </Link>
    </section>
  );
}
