import { ScenarioWorkbench } from "@/components/ScenarioWorkbench";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";
export default function ModelPage(){return <><PageIntro eyebrow="Model / synthetic projection" title="Make the assumptions portable." description="Change inputs, persist them locally, open an exact scenario permalink, and print a projected performer statement from the canonical calculator."><TruthNotice>Every amount is projected from synthetic assumptions. Nothing shown is revenue, a sale, a payout history, or financial advice.</TruthNotice></PageIntro><section className="surface-section"><Container><ScenarioWorkbench/></Container></section></>;}
