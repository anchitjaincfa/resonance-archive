import { notFound } from "next/navigation";
import { flagshipSpecimen } from "@/domain";

export const dynamicParams = false;
export function generateStaticParams() { return [{ id: flagshipSpecimen.slug }]; }

export default async function InstrumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== flagshipSpecimen.slug) notFound();
  return <article className="mx-auto max-w-5xl px-6 py-20" data-print-record="specimen"><p className="text-xs font-semibold uppercase tracking-widest text-amber-800">{flagshipSpecimen.id} · synthetic specimen</p><h1 className="mt-5 font-serif text-6xl">{flagshipSpecimen.name}</h1><p className="mt-7 max-w-2xl text-lg leading-8">{flagshipSpecimen.summary}</p><div className="mt-10 border border-stone-500 p-6"><strong>{flagshipSpecimen.disclosure.label}</strong><p className="mt-2 text-stone-700">{flagshipSpecimen.disclosure.statement}</p></div></article>;
}
