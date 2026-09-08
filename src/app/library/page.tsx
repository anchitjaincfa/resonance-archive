import { LocalLibraryPanel } from "@/components/LocalLibraryPanel";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";

export default function LibraryPage() {
  return <><PageIntro eyebrow="Library / this browser" title="A shelf that stays here." description="Keep one indicative license choice on this device while exploring the prototype."><TruthNotice>The library uses validated local browser storage only. It is not an account, entitlement, order, download, or proof of ownership.</TruthNotice></PageIntro><section className="surface-section"><Container><LocalLibraryPanel/><div className="privacy-strip"><span>Device only</span><span>Maximum 20 entries</span><span>No personal data</span><span>Resettable</span></div></Container></section></>;
}
