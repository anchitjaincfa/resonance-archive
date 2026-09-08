import { notFound } from "next/navigation";
import { flagshipSpecimen } from "@/domain";

export const dynamicParams = false;
export function generateStaticParams() { return [{ id: flagshipSpecimen.slug }]; }

export default async function ProvenancePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== flagshipSpecimen.slug) notFound();
  const artifact = flagshipSpecimen.provenance;
  return <section className="mx-auto max-w-5xl px-6 py-20"><p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">Synthetic provenance artifact</p><h1 className="mt-5 font-serif text-6xl">Verification record</h1><dl className="mt-10 grid gap-6 border-y border-stone-500 py-8"><div><dt className="text-sm text-stone-600">Artifact</dt><dd>{artifact.id}</dd></div><div><dt className="text-sm text-stone-600">Source</dt><dd>{artifact.source}</dd></div><div><dt className="text-sm text-stone-600">Digest ({artifact.algorithm})</dt><dd className="break-all font-mono text-sm">{artifact.digest}</dd></div></dl><p className="mt-8 text-sm text-stone-700">This M0 value is a schema-valid fixture, not proof of a real recording. Later milestones will replace it with a computed digest over deterministic PCM.</p></section>;
}
