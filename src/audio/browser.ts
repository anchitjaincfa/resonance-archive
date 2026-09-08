import { PCM_SAMPLE_RATE, type SynthesisRecipe } from "./contracts";

export type TuningVariant = "native" | "12tet";
export const CROSSFADE_SECONDS = 0.035;

function divideRounded(numerator: number, denominator: number): number {
  return numerator < 0 ? -Math.floor((-numerator + denominator / 2) / denominator) : Math.floor((numerator + denominator / 2) / denominator);
}

export function recipeWithCentsOffset(recipe: SynthesisRecipe, cents: number): SynthesisRecipe {
  if (!Number.isInteger(cents) || cents < -100 || cents > 100) throw new RangeError("Cents offset must be an integer from -100 to 100");
  const delta = divideRounded(recipe.phaseIncrement * cents * 693, 1_200_000);
  return { ...recipe, phaseIncrement: recipe.phaseIncrement + delta };
}

export function canonicalBytesToFloat32(bytes: Uint8Array): Float32Array<ArrayBuffer> {
  if (bytes.byteLength === 0 || bytes.byteLength % 2 !== 0) throw new Error("Canonical PCM must contain complete 16-bit frames");
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const samples: Float32Array<ArrayBuffer> = new Float32Array(bytes.byteLength / 2);
  for (let index = 0; index < samples.length; index += 1) samples[index] = view.getInt16(index * 2, true) / 32_768;
  return samples;
}

export function waveformPeaks(bytes: Uint8Array, bucketCount = 48): number[] {
  if (!Number.isInteger(bucketCount) || bucketCount < 1 || bucketCount > 256) throw new RangeError("Waveform buckets must be between 1 and 256");
  const samples = canonicalBytesToFloat32(bytes);
  return Array.from({ length: bucketCount }, (_, bucket) => {
    const start = Math.floor((bucket * samples.length) / bucketCount);
    const end = Math.max(start + 1, Math.floor(((bucket + 1) * samples.length) / bucketCount));
    let peak = 0;
    for (let index = start; index < Math.min(end, samples.length); index += 1) peak = Math.max(peak, Math.abs(samples[index]));
    return peak;
  });
}

function audioContextConstructor(): typeof AudioContext {
  const browserWindow = window as typeof window & { webkitAudioContext?: typeof AudioContext };
  const Constructor = window.AudioContext ?? browserWindow.webkitAudioContext;
  if (!Constructor) throw new Error("Web Audio is unavailable in this browser");
  return Constructor;
}

function audioBuffer(context: AudioContext, bytes: Uint8Array): AudioBuffer {
  const samples = canonicalBytesToFloat32(bytes);
  const buffer = context.createBuffer(1, samples.length, PCM_SAMPLE_RATE);
  buffer.copyToChannel(samples, 0);
  return buffer;
}

export type PcmVoice = { stop: () => Promise<void> };

export async function startPcmVoice(bytes: Uint8Array, loop = false): Promise<PcmVoice> {
  const Context = audioContextConstructor();
  const context = new Context();
  await context.resume();
  const source = context.createBufferSource();
  source.buffer = audioBuffer(context, bytes);
  source.loop = loop;
  source.connect(context.destination);
  source.start(context.currentTime + 0.005);
  let stopped = false;
  return { async stop() { if (stopped) return; stopped = true; try { source.stop(); } catch {} source.disconnect(); await context.close(); } };
}

export type DualPcmTransport = { select: (variant: TuningVariant) => void; stop: () => Promise<void>; startedAt: number };

export async function startDualPcmTransport(nativeBytes: Uint8Array, equalTemperamentBytes: Uint8Array, selected: TuningVariant): Promise<DualPcmTransport> {
  const Context = audioContextConstructor();
  const context = new Context();
  await context.resume();
  const nativeSource = context.createBufferSource();
  const equalSource = context.createBufferSource();
  const nativeGain = context.createGain();
  const equalGain = context.createGain();
  nativeSource.buffer = audioBuffer(context, nativeBytes);
  equalSource.buffer = audioBuffer(context, equalTemperamentBytes);
  nativeSource.loop = true;
  equalSource.loop = true;
  nativeSource.connect(nativeGain).connect(context.destination);
  equalSource.connect(equalGain).connect(context.destination);
  nativeGain.gain.value = selected === "native" ? 1 : 0;
  equalGain.gain.value = selected === "12tet" ? 1 : 0;
  const startedAt = context.currentTime + 0.01;
  nativeSource.start(startedAt);
  equalSource.start(startedAt);
  let stopped = false;
  return {
    startedAt,
    select(variant) {
      if (stopped) return;
      const now = context.currentTime;
      for (const [gain, target] of [[nativeGain, variant === "native" ? 1 : 0], [equalGain, variant === "12tet" ? 1 : 0]] as const) {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.linearRampToValueAtTime(target, now + CROSSFADE_SECONDS);
      }
    },
    async stop() {
      if (stopped) return;
      stopped = true;
      for (const source of [nativeSource, equalSource]) { try { source.stop(); } catch {} source.disconnect(); }
      nativeGain.disconnect(); equalGain.disconnect();
      await context.close();
    },
  };
}
