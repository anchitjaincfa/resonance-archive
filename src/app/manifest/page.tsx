import Link from "next/link";
import { prototypeManifest } from "@/domain";

export default function ManifestPage() {
  return <section className="mx-auto max-w-5xl px-6 py-20"><p className="text-xs font-semibold uppercase tracking-widest text-amber-800">Machine-readable honesty contract</p><h1 className="mt-5 font-serif text-6xl">Prototype manifest</h1><p className="mt-6 text-stone-700">The same fixture is available at <Link className="underline" href="/prototype-manifest.json">/prototype-manifest.json</Link>.</p><pre aria-label="Prototype manifest JSON" tabIndex={0} className="mt-10 overflow-auto bg-stone-950 p-6 text-sm text-stone-100">{JSON.stringify(prototypeManifest, null, 2)}</pre></section>;
}
