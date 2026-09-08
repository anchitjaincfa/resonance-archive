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
    recipeId: "SYN-RCP-0001",
    byteLength: 44_100,
    algorithm: "SHA-256",
    digest: "01cb5b38d02a3cb6e9f09d65e7e0ace1236bbeede17de885694be769078f6b2b",
    source: "deterministic-synthetic-pcm",
  },
} satisfies InstrumentSpecimen;

export const prototypeManifest = {
  version: 1,
  status: "vision-prototype",
  built: ["route scaffold", "domain validation", "static export configuration", "security headers", "automated test foundation", "deterministic PCM engine", "browser SHA-256 verification", "shared economics calculator", "validated local state"],
  simulated: ["catalog specimen", "rights workflow", "economics outputs"],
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
