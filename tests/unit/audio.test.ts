import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { goldenRecipes, goldenSha256, renderCanonicalPcm, synthesizePcm16 } from "../../src/audio";

const nodeSha256 = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");
describe("deterministic PCM", () => {
  for (const name of Object.keys(goldenRecipes) as Array<keyof typeof goldenRecipes>) it(`matches the ${name} golden`, () => { const bytes = renderCanonicalPcm(goldenRecipes[name]); expect(nodeSha256(bytes)).toBe(goldenSha256[name]); });
  it("is mono 44.1kHz signed 16-bit output with deterministic replay", () => { const recipe = goldenRecipes.dryPulse; const first = synthesizePcm16(recipe); const second = synthesizePcm16(recipe); expect(first).toEqual(second); expect(first).toHaveLength(recipe.lengthFrames); expect(Math.max(...first)).toBeLessThanOrEqual(32767); expect(Math.min(...first)).toBeGreaterThanOrEqual(-32768); });
});
