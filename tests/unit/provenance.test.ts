import { describe, expect, it } from "vitest";
import { goldenRecipes, goldenSha256, renderCanonicalPcm } from "../../src/audio";
import { createMutationDemo, verifySha256 } from "../../src/provenance/verify";

describe("browser provenance verification", () => {
  it("verifies the actual canonical PCM bytes with Web Crypto", async () => { const bytes = renderCanonicalPcm(goldenRecipes.studyTone); await expect(verifySha256(bytes, goldenSha256.studyTone)).resolves.toMatchObject({ verified: true, byteLength: 44100 }); });
  it("demonstrates that a one-bit mutation fails verification without changing the source buffer", async () => { const bytes = renderCanonicalPcm(goldenRecipes.studyTone); const original = bytes[7]; const mutated = createMutationDemo(bytes, 7); expect(bytes[7]).toBe(original); expect(mutated[7]).toBe(original ^ 1); await expect(verifySha256(mutated, goldenSha256.studyTone)).resolves.toMatchObject({ verified: false }); });
});
