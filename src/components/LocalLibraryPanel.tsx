"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { emptyLocalLibrary, localLibraryKey, localLibrarySchema, type LocalLibrary } from "@/domain/local-library";

export function LocalLibraryPanel() {
  const [library, setLibrary] = useState<LocalLibrary | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(localLibraryKey);
        if (!raw || raw.length > 10_000) { setLibrary(emptyLocalLibrary); return; }
        const parsed = localLibrarySchema.safeParse(JSON.parse(raw));
        setLibrary(parsed.success ? parsed.data : emptyLocalLibrary);
      } catch { setLibrary(emptyLocalLibrary); }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function clear() { window.localStorage.removeItem(localLibraryKey); setLibrary(emptyLocalLibrary); }

  if (library === null) return <p className="local-status" aria-live="polite">Reading this device…</p>;
  if (library.entries.length === 0) return <div className="empty-state"><p className="eyebrow">0 saved specimens</p><h2>Your shelf is clear.</h2><p>Choose an indicative license on the pricing page to test this local workspace.</p><Link className="button button--ink" href="/pricing">Compare concept licenses</Link></div>;
  return <div className="library-list"><div><p className="eyebrow">Saved on this device</p><h2>Reed Harmonium Study</h2><p>{library.entries[0]?.license} concept license · no purchase</p></div><Link className="text-link" href="/instruments/reed-harmonium-study">Open specimen →</Link><button className="button button--quiet" type="button" onClick={clear}>Clear local library</button></div>;
}
