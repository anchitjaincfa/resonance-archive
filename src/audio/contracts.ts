import { z } from "zod";

export const PCM_SAMPLE_RATE = 44_100 as const;
export const PCM_CHANNELS = 1 as const;
export const PCM_BIT_DEPTH = 16 as const;
export const Q15_MAX = 32_767 as const;

export const synthesisRecipeSchema = z.object({
  version: z.literal(1),
  sampleRate: z.literal(PCM_SAMPLE_RATE),
  channels: z.literal(PCM_CHANNELS),
  bitDepth: z.literal(PCM_BIT_DEPTH),
  lengthFrames: z.number().int().min(1).max(PCM_SAMPLE_RATE * 30),
  phaseIncrement: z.number().int().min(1).max(0xffff_ffff),
  seed: z.number().int().min(1).max(0xffff_ffff),
  amplitudeQ15: z.number().int().min(0).max(Q15_MAX),
  noiseAmplitudeQ15: z.number().int().min(0).max(Q15_MAX),
  attackFrames: z.number().int().min(0),
  releaseFrames: z.number().int().min(0),
}).refine((recipe) => recipe.attackFrames <= recipe.lengthFrames && recipe.releaseFrames <= recipe.lengthFrames, {
  message: "Envelope segments cannot exceed the rendered frame count",
});

export type SynthesisRecipe = z.infer<typeof synthesisRecipeSchema>;
export type SynthesisRequest = { requestId: string; recipe: SynthesisRecipe };
export type SynthesisResponse = { requestId: string; pcm: ArrayBuffer; sampleRate: typeof PCM_SAMPLE_RATE; channels: typeof PCM_CHANNELS; bitDepth: typeof PCM_BIT_DEPTH };
