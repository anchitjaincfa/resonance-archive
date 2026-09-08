import Link from "next/link";
import { flagshipSpecimen } from "@/domain";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid min-h-[72vh] max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-800">Rare instruments · playable context</p>
          <h1 className="mt-5 font-serif text-6xl leading-[.92] tracking-tight sm:text-8xl">Preserve a sound. Share its story.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-stone-700">A vision for deeply playable sample instruments with transparent provenance, consent, and performer participation.</p>
          <div className="mt-9 flex flex-wrap gap-4"><Link className="bg-stone-950 px-5 py-3 text-sm font-semibold text-stone-50" href="/discover">Explore the concept</Link><Link className="border border-stone-900 px-5 py-3 text-sm font-semibold" href="/rights">Read the rights method</Link></div>
        </div>
        <aside className="border border-stone-900 bg-stone-950 p-8 text-stone-100">
          <p className="text-xs uppercase tracking-widest text-amber-300">Flagship synthetic specimen</p>
          <h2 className="mt-4 font-serif text-4xl">{flagshipSpecimen.name}</h2>
          <dl className="mt-8 grid grid-cols-2 gap-5 text-sm"><div><dt className="text-stone-400">Identifier</dt><dd>{flagshipSpecimen.id}</dd></div><div><dt className="text-stone-400">Status</dt><dd>Concept only</dd></div><div><dt className="text-stone-400">Layers</dt><dd>{flagshipSpecimen.velocityLayers} synthetic</dd></div><div><dt className="text-stone-400">Round robins</dt><dd>{flagshipSpecimen.roundRobins} synthetic</dd></div></dl>
          <Link className="mt-9 inline-block border-b border-amber-300 pb-1 text-sm" href={`/instruments/${flagshipSpecimen.slug}`}>Open specimen</Link>
        </aside>
      </section>
    </>
  );
}
