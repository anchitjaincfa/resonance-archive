import { z } from "zod";
import { synthesisRecipeSchema } from "../audio/contracts";
import { calculateEconomics, economicsAssumptionsSchema, referenceScenario, type EconomicsAssumptions } from "../economics";
import { createLocalStateStore } from "../state";

export const scenarioStore=createLocalStateStore({key:"scenario",version:1,schema:economicsAssumptionsSchema,maxBytes:8_000});
export const recipeStore=createLocalStateStore({key:"session-recipe",version:1,schema:synthesisRecipeSchema,maxBytes:12_000});
export const rightsChecklistSchema=z.object({version:z.literal(1),family:z.string().min(1),authority:z.enum(["performer","owner","representative","researcher"]),culturalContext:z.enum(["yes","unknown","no"]),checks:z.object({ownershipMapped:z.boolean(),compositionAndCulturalPermissionsInvestigated:z.boolean(),productionAssignmentsPlanned:z.boolean(),commercialTermsNeedLegalReview:z.literal(true)}),transmitted:z.literal(false)});
export type RightsChecklist=z.infer<typeof rightsChecklistSchema>;

const keys={priceCents:"price",paidUnits:"units",refundRateBps:"refund",merchantFeeBps:"fee",fixedCostsCents:"fixed",performerShareBps:"share"} as const;
export function scenarioFromQuery(query:URLSearchParams):EconomicsAssumptions|null{if(Object.values(keys).some(key=>!query.has(key)))return null;const candidate=Object.fromEntries(Object.entries(keys).map(([field,key])=>[field,Number(query.get(key))]));const parsed=economicsAssumptionsSchema.safeParse(candidate);return parsed.success?parsed.data:null;}
export function scenarioQuery(input:EconomicsAssumptions):string{const params=new URLSearchParams();for(const [field,key] of Object.entries(keys) as [keyof EconomicsAssumptions,string][])params.set(key,String(input[field]));return `?${params.toString()}`;}
export function projectScenario(input:EconomicsAssumptions){const assumptions=economicsAssumptionsSchema.parse(input);const result=calculateEconomics(assumptions);return{assumptions,result,statement:{status:"projected" as const,paidUnits:assumptions.paidUnits,netReceiptsCents:result.netReceiptsCents,performerShareBps:assumptions.performerShareBps,performerRoyaltyCents:result.performerRoyaltyCents}};}
export const defaultScenario:EconomicsAssumptions={...referenceScenario};
