"use client";

import { useEffect, useState } from "react";
import { emptyLocalLibrary, licenseKindSchema, localLibraryKey, localLibrarySchema, type LicenseKind } from "@/domain/local-library";
import { flagshipSpecimen } from "@/domain";

const options: ReadonlyArray<{ id: LicenseKind; name: string; price: string; detail: string }> = [
  { id: "personal", name: "Personal", price: "$79 concept price", detail: "One creator; released work permitted under illustrative terms." },
  { id: "professional", name: "Professional", price: "$149 concept price", detail: "One commercial studio seat; client work contemplated." },
  { id: "institutional", name: "Institutional", price: "Quote required in a real product", detail: "Multi-seat education or organization use; not available here." },
];

export function LicensePicker() {
  const [selected, setSelected] = useState<LicenseKind>("personal");
  const [status, setStatus] = useState("Nothing has been saved.");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(localLibraryKey);
        if (!raw || raw.length > 10_000) return;
        const parsed = localLibrarySchema.safeParse(JSON.parse(raw));
        const saved = parsed.success ? parsed.data.entries.find((entry) => entry.specimenId === flagshipSpecimen.id) : undefined;
        if (saved) { setSelected(saved.license); setStatus(`Saved locally: ${saved.license} concept license.`); }
      } catch { window.localStorage.removeItem(localLibraryKey); }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function save() {
    const license = licenseKindSchema.parse(selected);
    const next = { ...emptyLocalLibrary, entries: [{ specimenId: flagshipSpecimen.id, license }] };
    window.localStorage.setItem(localLibraryKey, JSON.stringify(next));
    setStatus(`Saved locally: ${license} concept license. No purchase was made.`);
  }

  return <div className="license-picker"><fieldset><legend>Choose an indicative license</legend>{options.map((option)=><label className="license-option" key={option.id}><input type="radio" name="license" value={option.id} checked={selected === option.id} onChange={() => setSelected(option.id)} /><span><b>{option.name}</b><small>{option.price}</small><em>{option.detail}</em></span></label>)}</fieldset><button className="button button--ink" type="button" onClick={save}>Save to this device</button><p className="local-status" aria-live="polite">{status}</p><p className="microcopy">Local prototype state only. No account, checkout, payment, or transmission.</p></div>;
}
