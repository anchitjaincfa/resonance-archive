import { z } from "zod";
import { syntheticIdSchema } from "./contracts";

export const licenseKindSchema = z.enum(["personal", "professional", "institutional"]);
export const localLibrarySchema = z.object({
  version: z.literal(1),
  entries: z.array(z.object({ specimenId: syntheticIdSchema, license: licenseKindSchema })).max(20),
});
export type LicenseKind = z.infer<typeof licenseKindSchema>;
export type LocalLibrary = z.infer<typeof localLibrarySchema>;
export const localLibraryKey = "resonance-archive:v1:library";
export const emptyLocalLibrary: LocalLibrary = { version: 1, entries: [] };
