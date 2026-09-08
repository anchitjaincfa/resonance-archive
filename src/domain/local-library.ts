import { z } from "zod";
import { createLocalStateStore } from "../state";
import { syntheticIdSchema } from "./contracts";

export const licenseKindSchema = z.enum(["personal", "professional", "institutional"]);
export const localLibrarySchema = z.object({
  entries: z.array(z.object({ specimenId: syntheticIdSchema, license: licenseKindSchema })).max(20),
});
export type LicenseKind = z.infer<typeof licenseKindSchema>;
export type LocalLibrary = z.infer<typeof localLibrarySchema>;
export const emptyLocalLibrary: LocalLibrary = { entries: [] };
export const localLibraryStore = createLocalStateStore({ key: "library", version: 1, schema: localLibrarySchema, maxBytes: 10_000 });
