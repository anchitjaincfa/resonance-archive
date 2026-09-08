import { z } from "zod";

export const syntheticIdSchema = z.string().regex(
  /^SYN-[A-Z]{3}-\d{4}$/,
  "Synthetic IDs must match SYN-[A-Z]{3}-dddd",
);

export const syntheticDisclosureSchema = z.object({
  synthetic: z.literal(true),
  label: z.string().min(1),
  statement: z.string().min(1),
});

export const provenanceArtifactSchema = z.object({
  id: syntheticIdSchema,
  specimenId: syntheticIdSchema,
  recipeId: syntheticIdSchema,
  byteLength: z.number().int().positive(),
  algorithm: z.literal("SHA-256"),
  digest: z.string().regex(/^[a-f0-9]{64}$/),
  source: z.literal("deterministic-synthetic-pcm"),
});

export const instrumentSpecimenSchema = z.object({
  id: syntheticIdSchema,
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  family: z.string().min(1),
  region: z.string().min(1),
  summary: z.string().min(1),
  tuningReferenceHz: z.number().positive(),
  range: z.object({ lowestMidi: z.number().int().min(0).max(127), highestMidi: z.number().int().min(0).max(127) }),
  articulations: z.array(z.string().min(1)).min(1),
  velocityLayers: z.number().int().positive(),
  roundRobins: z.number().int().positive(),
  rightsStatus: z.enum(["concept-only", "research-required", "cleared"]),
  disclosure: syntheticDisclosureSchema,
  provenance: provenanceArtifactSchema,
}).refine(({ id, provenance }) => id === provenance.specimenId, {
  message: "Provenance must reference its specimen",
  path: ["provenance", "specimenId"],
});

export const prototypeManifestSchema = z.object({
  version: z.literal(1),
  status: z.literal("vision-prototype"),
  built: z.array(z.string()),
  simulated: z.array(z.string()),
  synthetic: z.array(z.string()),
  deferred: z.array(z.string()),
  routes: z.array(z.object({
    path: z.string().startsWith("/"),
    status: z.enum(["built", "scaffold", "deferred"]),
    detail: z.string().min(1),
  })),
  constraints: z.object({
    serverRoutes: z.literal(false),
    externalRuntimeRequests: z.literal(false),
    realPeopleOrPartners: z.literal(false),
  }),
});

export type InstrumentSpecimen = z.infer<typeof instrumentSpecimenSchema>;
export type PrototypeManifest = z.infer<typeof prototypeManifestSchema>;
