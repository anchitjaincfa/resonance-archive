"use client";

import { useState } from "react";

import { synthesizeInWorker } from "@/audio/client";
import { goldenRecipes, goldenSha256 } from "@/audio/goldens";
import { renderCanonicalPcm } from "@/audio/pcm";

type GoldenName = keyof typeof goldenRecipes;
type ProbeResult = {
  name: GoldenName;
  byteLength: number;
  bytesEqual: boolean;
  formatMatches: boolean;
  browserSha256: string;
  workerSha256: string;
  expectedSha256: string;
};

const goldenNames = Object.keys(goldenRecipes) as GoldenName[];

async function sha256(bytes: Uint8Array): Promise<string> {
  const owned = Uint8Array.from(bytes);
  const digest = await crypto.subtle.digest("SHA-256", owned.buffer);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function BrowserDeterminismProbe() {
  const [results, setResults] = useState<ProbeResult[]>([]);
  const [state, setState] = useState<"idle" | "running" | "passed" | "failed">("idle");
  const [error, setError] = useState("");

  async function runProbe() {
    setState("running");
    setError("");
    setResults([]);
    try {
      const next: ProbeResult[] = [];
      for (const name of goldenNames) {
        const recipe = goldenRecipes[name];
        const browserBytes = Uint8Array.from(renderCanonicalPcm(recipe));
        const response = await synthesizeInWorker(recipe);
        const workerBytes = new Uint8Array(response.pcm);
        const bytesEqual = browserBytes.length === workerBytes.length
          && browserBytes.every((byte, index) => byte === workerBytes[index]);
        next.push({
          name,
          byteLength: workerBytes.byteLength,
          bytesEqual,
          formatMatches: response.sampleRate === recipe.sampleRate
            && response.channels === recipe.channels
            && response.bitDepth === recipe.bitDepth,
          browserSha256: await sha256(browserBytes),
          workerSha256: await sha256(workerBytes),
          expectedSha256: goldenSha256[name],
        });
      }
      setResults(next);
      setState(next.every(result => result.bytesEqual
        && result.formatMatches
        && result.browserSha256 === result.expectedSha256
        && result.workerSha256 === result.expectedSha256) ? "passed" : "failed");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Determinism probe failed");
      setState("failed");
    }
  }

  return (
    <section className="mx-auto max-w-5xl border-x border-t border-stone-500 px-6 py-10" aria-labelledby="determinism-heading">
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">M5 browser QA probe</p>
      <h2 id="determinism-heading" className="mt-3 font-serif text-3xl">Deterministic PCM contract</h2>
      <p className="mt-4 max-w-3xl text-stone-700">
        This local-only probe renders committed synthetic recipes in this browser and in the production worker,
        then compares every byte and both browser-computed SHA-256 digests with the committed goldens.
      </p>
      <button className="button button--ink mt-6" type="button" onClick={runProbe} disabled={state === "running"}>
        {state === "running" ? "Checking…" : "Run deterministic check"}
      </button>
      <p className="mt-4" role="status" data-testid="determinism-status">
        {state === "idle" ? "Not run." : state === "running" ? "Checking three synthetic recipes…" : state === "passed" ? "All browser and worker goldens match." : "Determinism check failed."}
      </p>
      {error ? <p className="mt-2 text-red-800" role="alert">{error}</p> : null}
      <ul className="mt-5 grid gap-3" data-testid="determinism-results">
        {results.map(result => (
          <li
            key={result.name}
            className="border border-stone-500 p-4 font-mono text-sm"
            data-golden-name={result.name}
            data-byte-length={result.byteLength}
            data-bytes-equal={String(result.bytesEqual)}
            data-format-matches={String(result.formatMatches)}
            data-browser-sha256={result.browserSha256}
            data-worker-sha256={result.workerSha256}
            data-expected-sha256={result.expectedSha256}
          >
            {result.name}: {result.bytesEqual && result.formatMatches ? "byte-identical" : "mismatch"}
          </li>
        ))}
      </ul>
    </section>
  );
}
