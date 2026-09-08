"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { flagshipSpecimen } from "@/domain";
import { emptyLocalLibrary, localLibraryStore, type LocalLibrary } from "@/domain/local-library";

export function LocalLibraryPanel() {
  const [library, setLibrary] = useState<LocalLibrary | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const loaded = localLibraryStore.load(window.localStorage);
      if (loaded.status === "valid") setLibrary(loaded.value);
      else {
        if (loaded.status === "invalid") localLibraryStore.reset(window.localStorage);
        setLibrary(emptyLocalLibrary);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function clear() {
    localLibraryStore.reset(window.localStorage);
    setLibrary(emptyLocalLibrary);
  }

  if (library === null) return <p className="local-status" aria-live="polite">Reading this device…</p>;
  if (library.entries.length === 0) return <div className="empty-state"><p className="eyebrow">0 saved specimens</p><h2>Your shelf is clear.</h2><p>Choose an indicative license on the pricing page to test this local workspace.</p><Link className="button button--ink" href="/pricing">Compare concept licenses</Link></div>;

  return <div className="library-list"><div><p className="eyebrow">Saved on this device</p><h2>{library.entries.length} concept {library.entries.length === 1 ? "entry" : "entries"}</h2><p className="microcopy">All entries and identities here are synthetic prototype data. No purchase or account exists.</p></div><ul>{library.entries.map((entry, index) => {const known = entry.specimenId === flagshipSpecimen.id; return <li className="library-entry" key={`${entry.specimenId}-${entry.license}-${index}`}><div><p className="eyebrow">{entry.specimenId}</p><h3>{known ? flagshipSpecimen.name : "Synthetic concept specimen"}</h3><p>{entry.license} concept license · no purchase</p></div>{known ? <Link className="text-link" href={`/instruments/${flagshipSpecimen.slug}`}>Open specimen →</Link> : <span className="unavailable-label">No detail route</span>}</li>;})}</ul><button className="button button--quiet" type="button" onClick={clear}>Clear local library</button></div>;
}
