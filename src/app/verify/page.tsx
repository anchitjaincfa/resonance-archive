import { BrowserDeterminismProbe } from "@/components/BrowserDeterminismProbe";
import { RoutePlaceholder } from "@/components/RoutePlaceholder";

export default function Page() {
  return (
    <>
      <RoutePlaceholder eyebrow="Provenance utility" title="Verify an artifact" description="The full artifact verifier is deferred; this scaffold includes the real local-only M5 browser determinism probe used by cross-browser QA." />
      <BrowserDeterminismProbe />
    </>
  );
}
