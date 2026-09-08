/// <reference lib="webworker" />
import { renderCanonicalPcm } from "./pcm";
import type { SynthesisRequest, SynthesisResponse } from "./contracts";

const worker = self as unknown as DedicatedWorkerGlobalScope;
worker.addEventListener("message", (event: MessageEvent<SynthesisRequest>) => {
  const { requestId, recipe } = event.data;
  const rendered = renderCanonicalPcm(recipe);
  const response: SynthesisResponse = { requestId, pcm: rendered.buffer as ArrayBuffer, sampleRate: 44_100, channels: 1, bitDepth: 16 };
  worker.postMessage(response, [response.pcm]);
});
