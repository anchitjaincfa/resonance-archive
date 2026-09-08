import { notFound } from "next/navigation";
import { flagshipSpecimen } from "@/domain";
import { DefinitionGrid, PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Badge, Container, LinkButton } from "@/ui";

export const dynamicParams = false;
export function generateStaticParams() { return [{ id: flagshipSpecimen.slug }]; }

export default async function ProvenancePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== flagshipSpecimen.slug) notFound();
  const artifact = flagshipSpecimen.provenance;
  return <><PageIntro eyebrow={`${artifact.id} / artifact record`} title="Inspect the chain." description="A human-readable view of the flagship fixture’s provenance contract."><TruthNotice>This schema-valid digest is a fixture, not computed proof of a real recording. Green denotes contract validity here, not real-world rights clearance.</TruthNotice></PageIntro><section className="surface-section section--studio"><Container><div className="record"><div className="record__top"><span>RESONANCE / PROVENANCE / V1</span><Badge tone="verified">Fixture validates</Badge></div><div className="digest"><span>{artifact.algorithm}</span><code>{artifact.digest}</code></div><DefinitionGrid items={[["Artifact",artifact.id],["Specimen",artifact.specimenId],["Source",artifact.source],["Rights",flagshipSpecimen.rightsStatus],["Claim scope","Deterministic PCM fixture only"],["External custody","None"]]}/><div className="record__actions"><LinkButton href="/verify" tone="paper">Open verifier concept</LinkButton><LinkButton href={`/instruments/${flagshipSpecimen.slug}`} tone="quiet">Return to specimen</LinkButton></div></div></Container></section><section className="surface-section"><Container className="two-column"><div><p className="eyebrow">What this record can say</p><h2>Value integrity is narrow.</h2></div><div className="prose"><p>If a future engine reproduces the exact generated PCM bytes, SHA-256 can show whether those bytes match. It cannot prove authorship, consent, session conditions, or ownership.</p><p>Those claims require signed records, documented custody, and review outside this prototype.</p></div></Container></section></>;
}
