import { describe, expect, it } from "vitest";
import { emptyLocalLibrary, licenseKindSchema, localLibrarySchema } from "../../src/domain/local-library";

describe("local library contract", () => {
  it("accepts the versioned empty state", () => { expect(localLibrarySchema.parse(emptyLocalLibrary)).toEqual({ version: 1, entries: [] }); });
  it("accepts only known indicative licenses", () => { expect(licenseKindSchema.safeParse("professional").success).toBe(true); expect(licenseKindSchema.safeParse("ownership").success).toBe(false); });
  it("rejects malformed and oversized state", () => { expect(localLibrarySchema.safeParse({ version: 1, entries: [{ specimenId: "real-1", license: "personal" }] }).success).toBe(false); expect(localLibrarySchema.safeParse({ version: 1, entries: Array.from({ length: 21 }, (_, index) => ({ specimenId: `SYN-TST-${String(index).padStart(4, "0")}`, license: "personal" })) }).success).toBe(false); });
});
