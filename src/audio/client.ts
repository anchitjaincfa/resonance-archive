import type { SynthesisRecipe, SynthesisRequest, SynthesisResponse } from "./contracts";

export function synthesizeManyInWorker(recipes: readonly SynthesisRecipe[]): Promise<SynthesisResponse[]> {
  if (recipes.length === 0) return Promise.resolve([]);
  const worker = new Worker(new URL("./pcm.worker.ts", import.meta.url), { type: "module", name: "resonance-pcm" });
  const requests = recipes.map((recipe) => ({ requestId: crypto.randomUUID(), recipe }) satisfies SynthesisRequest);
  const indexById = new Map(requests.map((request, index) => [request.requestId, index]));
  const responses = new Array<SynthesisResponse>(requests.length);
  return new Promise((resolve, reject) => {
    let remaining = requests.length;
    const finishWithError = (message: string) => { worker.terminate(); reject(new Error(message)); };
    worker.addEventListener("message", (event: MessageEvent<SynthesisResponse>) => {
      const index = indexById.get(event.data.requestId);
      if (index === undefined || responses[index]) return;
      responses[index] = event.data;
      remaining -= 1;
      if (remaining === 0) { worker.terminate(); resolve(responses); }
    });
    worker.addEventListener("error", (event) => finishWithError(event.message || "PCM worker failed"));
    for (const request of requests) worker.postMessage(request);
  });
}

export async function synthesizeInWorker(recipe: SynthesisRecipe): Promise<SynthesisResponse> {
  const [response] = await synthesizeManyInWorker([recipe]);
  return response;
}
