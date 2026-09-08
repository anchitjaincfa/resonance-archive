import { BrowserDeterminismProbe } from "@/components/BrowserDeterminismProbe";
import { ProvenanceInspector } from "@/components/ProvenanceInspector";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";

export default function VerifyPage() {
  return (
    <>
      <PageIntro eyebrow="Verifier / local utility" title="Recompute what the record actually proves." description="Generate the canonical synthetic PCM in a worker and compare its real browser SHA-256 with the provenance artifact.">
        <TruthNotice>A match proves byte integrity only—not a real recording, authorship, consent, custody, or rights. The mutation demonstration intentionally changes one bit and should fail.</TruthNotice>
      </PageIntro>
      <section className="surface-section">
        <Container>
          <ProvenanceInspector />
          <BrowserDeterminismProbe />
        </Container>
      </section>
    </>
  );
}
