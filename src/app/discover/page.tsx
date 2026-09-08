import { DiscoveryBrowser } from "@/components/DiscoveryBrowser";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";
export default function DiscoverPage(){return <><PageIntro eyebrow="Catalog / synthetic specimens" title="Find an unfamiliar color." description="Search and filter a deliberately small concept catalog by family, playing character, and detail availability."><TruthNotice>All three entries and their metadata are synthetic. Only the flagship has a detailed prototype; none represents a recorded product.</TruthNotice></PageIntro><section className="surface-section"><Container><DiscoveryBrowser/></Container></section></>;}
