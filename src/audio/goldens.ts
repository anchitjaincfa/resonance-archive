import type { SynthesisRecipe } from "./contracts";

export const goldenRecipes = {
  studyTone: { version: 1, sampleRate: 44_100, channels: 1, bitDepth: 16, lengthFrames: 22_050, phaseIncrement: 42_852_281, seed: 305_419_896, amplitudeQ15: 24_576, noiseAmplitudeQ15: 512, attackFrames: 441, releaseFrames: 2_205 },
  lowDrone: { version: 1, sampleRate: 44_100, channels: 1, bitDepth: 16, lengthFrames: 11_025, phaseIncrement: 21_426_141, seed: 2_654_435_769, amplitudeQ15: 21_000, noiseAmplitudeQ15: 128, attackFrames: 2_205, releaseFrames: 2_205 },
  dryPulse: { version: 1, sampleRate: 44_100, channels: 1, bitDepth: 16, lengthFrames: 4_096, phaseIncrement: 85_618_442, seed: 3_735_928_559, amplitudeQ15: 28_000, noiseAmplitudeQ15: 2_048, attackFrames: 32, releaseFrames: 3_072 },
} as const satisfies Record<string, SynthesisRecipe>;

export const goldenSha256 = {
  studyTone: "01cb5b38d02a3cb6e9f09d65e7e0ace1236bbeede17de885694be769078f6b2b",
  lowDrone: "f80a1518d1c59b73b6f011a38d37d5eaa7d8e928f5386de12e2cd146a44741e2",
  dryPulse: "53a91834a968302310f4f224d45a70eac7e824ee7b1f33fa63e108ed5211b3db",
} as const satisfies Record<keyof typeof goldenRecipes, string>;
