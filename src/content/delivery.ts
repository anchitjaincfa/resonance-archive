import { prototypeManifest, type PrototypeManifest } from "../domain";

export type DeliveryStatus = "Built" | "In progress" | "Deferred";
export type DeliveryMilestone = {
  id: `M${number}`;
  title: string;
  status: DeliveryStatus;
  detail: string;
  routePaths?: readonly string[];
};

const m2Routes = [
  "/discover",
  "/instruments/[id]",
  "/instruments/[id]/provenance",
  "/verify",
  "/lab/tuning",
  "/submit",
] as const;
const m3Routes = ["/library", "/studio", "/model", "/pricing"] as const;
const m4Routes = ["/rights", "/collaborators", "/about", "/roadmap", "/manifest"] as const;

function statusForRoutes(manifest: PrototypeManifest, routePaths: readonly string[]): DeliveryStatus {
  const statuses = routePaths.map(path => manifest.routes.find(route => route.path === path)?.status);
  if (statuses.every(status => status === "built")) return "Built";
  if (statuses.every(status => status === "deferred")) return "Deferred";
  return "In progress";
}

export function createDeliveryMilestones(manifest: PrototypeManifest): readonly DeliveryMilestone[] {
  return [
    {
      id: "M0",
      title: "Foundation",
      status: "Built",
      detail: "Static export, design system, contracts, security policy, guards, and CI are built.",
    },
    {
      id: "M1",
      title: "Core modules",
      status: "Built",
      detail: "Deterministic PCM and goldens, browser hashing, provenance schema, economics calculator, and validated state utilities are built.",
    },
    {
      id: "M2",
      title: "Flagship experiences",
      status: statusForRoutes(manifest, m2Routes),
      detail: "Synthetic discovery, flagship playback and mapping, provenance verification, tuning A/B, and the in-memory rights gate are built.",
      routePaths: m2Routes,
    },
    {
      id: "M3",
      title: "Workspaces",
      status: statusForRoutes(manifest, m3Routes),
      detail: "The local library, indicative licenses, shared scenario persistence and permalinks, recipe portability, and statement printing are built.",
      routePaths: m3Routes,
    },
    {
      id: "M4",
      title: "Trust surfaces",
      status: statusForRoutes(manifest, m4Routes),
      detail: "Rights methodology, future-role context, project boundaries, roadmap, and human-readable manifest surfaces are built.",
      routePaths: m4Routes,
    },
    {
      id: "M5",
      title: "Integration audit",
      status: "In progress",
      detail: "Workflow portability, print, accessibility, output-identity, and cross-browser golden checks are built; final review remains in progress.",
    },
    {
      id: "M6",
      title: "Production proof",
      status: "Deferred",
      detail: "Deployment, public HTTP and security-header verification, real recordings, rights clearance, accounts, and commerce are deferred.",
    },
  ];
}

export const deliveryMilestones = createDeliveryMilestones(prototypeManifest);