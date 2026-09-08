"use client";

import { useState } from "react";
import { flagshipSpecimen, provenanceArtifactSchema } from "@/domain";

const example = JSON.stringify(flagshipSpecimen.provenance, null, 2);

export function ProvenanceInspector() {
  const [value, setValue] = useState(example);
  const [result, setResult] = useState("Paste or edit a record, then inspect it locally.");
  const [valid, setValid] = useState<boolean | null>(null);
  function inspect() { try { const parsed = provenanceArtifactSchema.safeParse(JSON.parse(value)); setValid(parsed.success); setResult(parsed.success ? "Schema valid. Digest not recomputed: no PCM bytes were supplied." : "Record does not match the prototype provenance schema."); } catch { setValid(false); setResult("Invalid JSON. Nothing was verified."); } }
  return <div className="verifier"><label htmlFor="artifact-json">Provenance JSON</label><textarea id="artifact-json" value={value} onChange={(event)=>setValue(event.target.value)} spellCheck={false}/><div className="verifier__actions"><button className="button button--ink" type="button" onClick={inspect}>Inspect locally</button><button className="button button--quiet" type="button" onClick={()=>{setValue(example);setValid(null);setResult("Example fixture restored.");}}>Restore example</button></div><div className={`verifier-result ${valid === false ? "verifier-result--invalid" : ""}`} aria-live="polite"><b>{valid === true ? "Schema valid / digest unverified" : valid === false ? "Not valid" : "Ready"}</b><p>{result}</p></div><p className="microcopy">Browser-only parsing. No upload or network request occurs.</p></div>;
}
