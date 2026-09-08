import { PCM_BIT_DEPTH, PCM_CHANNELS, PCM_SAMPLE_RATE, Q15_MAX, synthesisRecipeSchema, type SynthesisRecipe } from "./contracts";

function divideTowardZero(numerator: number, denominator: number): number {
  return numerator < 0 ? -Math.floor(-numerator / denominator) : Math.floor(numerator / denominator);
}

function nextXorshift32(value: number): number {
  let next = value >>> 0;
  next ^= next << 13;
  next ^= next >>> 17;
  next ^= next << 5;
  return next >>> 0;
}

function envelopeGainQ15(frame: number, recipe: SynthesisRecipe): number {
  let gain: number = Q15_MAX;
  if (recipe.attackFrames > 0 && frame < recipe.attackFrames) {
    gain = Math.floor((frame * Q15_MAX) / recipe.attackFrames);
  }
  const releaseStart = recipe.lengthFrames - recipe.releaseFrames;
  if (recipe.releaseFrames > 0 && frame >= releaseStart) {
    const releaseGain = Math.floor(((recipe.lengthFrames - 1 - frame) * Q15_MAX) / recipe.releaseFrames);
    gain = Math.min(gain, releaseGain);
  }
  return gain;
}

export function synthesizePcm16(input: SynthesisRecipe): Int16Array {
  const recipe = synthesisRecipeSchema.parse(input);
  const pcm = new Int16Array(recipe.lengthFrames);
  let phase = 0;
  let random = recipe.seed >>> 0;

  for (let frame = 0; frame < recipe.lengthFrames; frame += 1) {
    phase = (phase + recipe.phaseIncrement) >>> 0;
    random = nextXorshift32(random);
    const oscillator = (phase >>> 16) - 32_768;
    const noise = (random >>> 16) - 32_768;
    let sample = divideTowardZero(oscillator * recipe.amplitudeQ15, Q15_MAX)
      + divideTowardZero(noise * recipe.noiseAmplitudeQ15, Q15_MAX);
    sample = divideTowardZero(sample * envelopeGainQ15(frame, recipe), Q15_MAX);
    pcm[frame] = Math.max(-32_768, Math.min(32_767, sample));
  }
  return pcm;
}

export function pcm16ToLittleEndianBytes(pcm: Int16Array): Uint8Array {
  const bytes = new Uint8Array(pcm.length * 2);
  const view = new DataView(bytes.buffer);
  for (let index = 0; index < pcm.length; index += 1) view.setInt16(index * 2, pcm[index], true);
  return bytes;
}

export function renderCanonicalPcm(input: SynthesisRecipe): Uint8Array {
  return pcm16ToLittleEndianBytes(synthesizePcm16(input));
}

export const canonicalPcmFormat = { sampleRate: PCM_SAMPLE_RATE, channels: PCM_CHANNELS, bitDepth: PCM_BIT_DEPTH, byteOrder: "little-endian" } as const;
