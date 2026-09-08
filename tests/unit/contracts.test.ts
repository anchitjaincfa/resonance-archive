import { describe, expect, it } from "vitest";
import { productRoutes } from "../../src/content/routes";
import { flagshipSpecimen, instrumentSpecimenSchema, prototypeManifest, prototypeManifestSchema, syntheticIdSchema } from "../../src/domain";

describe("synthetic domain contracts", () => {
  it("accepts the flagship fixture", () => { expect(instrumentSpecimenSchema.parse(flagshipSpecimen)).toEqual(flagshipSpecimen); });
  it("rejects identifiers that could be mistaken for production records", () => { expect(syntheticIdSchema.safeParse("HRM-1").success).toBe(false); });
  it("requires adjacent synthetic disclosure", () => { const candidate = { ...flagshipSpecimen, disclosure: undefined }; expect(instrumentSpecimenSchema.safeParse(candidate).success).toBe(false); });
  it("validates the honesty manifest", () => { expect(prototypeManifestSchema.parse(prototypeManifest)).toEqual(prototypeManifest); });
  it("routes the flagship and its provenance by its validated slug", () => {
    const specimenPath = `/instruments/${flagshipSpecimen.slug}`;
    expect(productRoutes).toContain(specimenPath);
    expect(productRoutes).toContain(`${specimenPath}/provenance`);
    expect(productRoutes.some(route => route.includes(flagshipSpecimen.id))).toBe(false);
  });
});
