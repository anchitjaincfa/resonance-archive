import { ScenarioWorkbench } from "@/components/ScenarioWorkbench";
import { SessionRecipePortability } from "@/components/SessionRecipePortability";
import { PageIntro, TruthNotice } from "@/components/ProductSurface";
import { Container } from "@/ui";
export default function StudioPage(){return <><PageIntro eyebrow="Studio / local workspace" title="Plan, save, and carry the recipe." description="Use the same canonical economics scenario as Model, then validate and export deterministic session parameters."><TruthNotice>Values are projected and recipes generate synthetic PCM only. Local saves stay in this browser; permalinks contain assumptions but no personal information.</TruthNotice></PageIntro><section className="surface-section section--studio"><Container><ScenarioWorkbench compact/><SessionRecipePortability/></Container></section></>;}
