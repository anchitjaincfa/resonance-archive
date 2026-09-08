import { EconomicsWorkbench } from "@/components/EconomicsWorkbench";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";

export default function ModelPage(){return <><PageIntro eyebrow="Model / synthetic projection" title="Make the assumptions visible." description="Change three inputs and inspect integer-cent outputs from the canonical economics module used across the prototype."><TruthNotice>Every amount is projected from synthetic assumptions. Nothing shown is revenue, a sale, a payout history, or financial advice.</TruthNotice></PageIntro><section className="surface-section"><Container><EconomicsWorkbench/></Container></section></>;}
