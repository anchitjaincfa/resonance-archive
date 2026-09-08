import { SubmissionWizard } from "@/components/SubmissionWizard";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";

export default function SubmitPage() { return <><PageIntro eyebrow="Proposal / local rights gate" title="Start with authority, not access." description="A four-step rehearsal for the questions that should be answered before an instrument is considered for capture."><TruthNotice>This workflow transmits and saves nothing. It avoids names, contact details, uploads, and free-text fields and does not create a proposal or relationship.</TruthNotice></PageIntro><section className="surface-section"><Container><SubmissionWizard/></Container></section></>; }
