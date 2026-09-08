import type { SynthesisRecipe, SynthesisRequest, SynthesisResponse } from "./contracts";

export function synthesizeInWorker(recipe: SynthesisRecipe): Promise<SynthesisResponse> {
  const worker = new Worker(new URL("./pcm.worker.ts", import.meta.url), { type: "module", name: "resonance-pcm" });
  const requestId = crypto.randomUUID();
  return new Promise((resolve, reject) => {
    worker.addEventListener("message", (event: MessageEvent<SynthesisResponse>) => { if (event.data.requestId === requestId) { worker.terminate(); resolve(event.data); } });
    worker.addEventListener("error", (event) => { worker.terminate(); reject(new Error(event.message || "PCM worker failed")); });
    const request: SynthesisRequest = { requestId, recipe };
    worker.postMessage(request);
  });
}
