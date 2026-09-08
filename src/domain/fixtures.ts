import type { InstrumentSpecimen, PrototypeManifest } from "./contracts";

export const flagshipSpecimen = {
  // Synthetic identifier; the required user-facing disclosure is stored below.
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
} satisfies InstrumentSpecimen;

export const prototypeManifest = {
  version: 1,
  status: "vision-prototype",
  built: ["route scaffold", "domain validation", "static export configuration", "security headers", "automated test foundation"],
  simulated: ["catalog specimen", "provenance digest", "rights workflow", "economics outputs"],
  synthetic: ["identifiers", "entities", "instrument metadata", "metrics", "audio claims"],
  deferred: ["deep route experiences", "recorded audio", "commerce", "accounts", "uploads", "network services", "performer contracts"],
  constraints: { serverRoutes: false, externalRuntimeRequests: false, realPeopleOrPartners: false },
  routes: [
    {
      "path": "/",
      "status": "built",
      "detail": "Editorial M0 shell implemented."
    },
    {
      "path": "/discover",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/instruments/[id]",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/instruments/[id]/provenance",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/verify",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/lab/tuning",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/submit",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/library",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/studio",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/model",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/rights",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/pricing",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/roadmap",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/about",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/collaborators",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/manifest",
      "status": "built",
      "detail": "M0 route scaffold only; deeper feature work is deferred."
    },
    {
      "path": "/prototype-manifest.json",
      "status": "built",
      "detail": "Static honesty manifest implemented."
    }
  ],
} satisfies PrototypeManifest;
