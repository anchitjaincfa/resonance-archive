import manifestJson from "../../public/prototype-manifest.json";
import { instrumentSpecimenSchema, prototypeManifestSchema } from "./contracts";

export const flagshipSpecimen = instrumentSpecimenSchema.parse({
  // Synthetic identifier; the adjacent disclosure is part of this same validated record.
  id: "SYN-HRM-0001",
  slug: "reed-harmonium-study",
  name: "Reed Harmonium Study",
  family: "Free reed",
  region: "South Asia — contextual research required",
  summary: "A fictional catalog specimen used to test a deeply playable, provenance-aware instrument experience.",
  tuningReferenceHz: 440,
  range: { lowestMidi: 48, highestMidi: 84 },
  articulations: ["sustain", "bellows-release"],
  velocityLayers: 3,
  roundRobins: 2,
  rightsStatus: "concept-only",
  disclosure: {
    synthetic: true,
    label: "Synthetic prototype specimen",
    statement: "No musician, owner, community, institution, or real recording is represented by this fixture.",
  },
  provenance: {
    id: "SYN-PRV-0001",
    specimenId: "SYN-HRM-0001",
    algorithm: "SHA-256",
    digest: "8eea5c1994ef1e47016549d365bb1978fba2a54fffb1f0f4c87cfdce78dbba30",
    source: "deterministic-synthetic-pcm",
  },
});

export const prototypeManifest = prototypeManifestSchema.parse(manifestJson);
