import { ProvenanceInspector } from "@/components/ProvenanceInspector";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";

export default function VerifyPage() { return <><PageIntro eyebrow="Verifier / local utility" title="Inspect what the record actually says." description="Parse a prototype provenance artifact in this browser and distinguish schema validity from cryptographic or real-world proof."><TruthNotice>The inspector validates JSON structure only. It cannot recompute a digest without source bytes, and it never treats a fixture digest as proof of consent, authorship, custody, or rights.</TruthNotice></PageIntro><section className="surface-section"><Container><ProvenanceInspector/></Container></section></>; }
