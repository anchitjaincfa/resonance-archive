import { notFound } from "next/navigation";
import { flagshipSpecimen } from "@/domain";

export const dynamicParams = false;
export function generateStaticParams() { return [{ id: flagshipSpecimen.slug }]; }

export default async function ProvenancePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== flagshipSpecimen.slug) notFound();
  const artifact = flagshipSpecimen.provenance;
  return <section className="mx-auto max-w-5xl px-6 py-20" data-print-record="provenance"><p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">Synthetic provenance artifact</p><h1 className="mt-5 font-serif text-6xl">Verification record</h1><dl className="mt-10 grid gap-6 border-y border-stone-500 py-8"><div><dt className="text-sm text-stone-600">Artifact</dt><dd>{artifact.id}</dd></div><div><dt className="text-sm text-stone-600">Recipe</dt><dd>{artifact.recipeId}</dd></div><div><dt className="text-sm text-stone-600">Canonical bytes</dt><dd>{artifact.byteLength.toLocaleString()}</dd></div><div><dt className="text-sm text-stone-600">Source</dt><dd>{artifact.source}</dd></div><div><dt className="text-sm text-stone-600">Digest ({artifact.algorithm})</dt><dd className="break-all font-mono text-sm">{artifact.digest}</dd></div></dl><p className="mt-8 text-sm text-stone-700">This digest is a real SHA-256 golden over deterministic synthetic PCM. It is not proof of a real recording.</p></section>;
}
