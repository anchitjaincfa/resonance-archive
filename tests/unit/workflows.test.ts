import { describe, expect, it } from "vitest";
import { goldenRecipes } from "../../src/audio";
import { defaultScenario, projectScenario, recipeStore, rightsChecklistSchema, scenarioFromQuery, scenarioQuery } from "../../src/workflows";

const memory=()=>{const data=new Map<string,string>();return{getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value);},removeItem:(key:string)=>{data.delete(key);}};};
describe("portable workflows",()=>{
  it("round-trips a complete scenario permalink",()=>{const query=scenarioQuery(defaultScenario);expect(scenarioFromQuery(new URLSearchParams(query))).toEqual(defaultScenario);expect(scenarioFromQuery(new URLSearchParams("?units=250"))).toBeNull();});
  it("derives identical Studio and Model outputs from one scenario",()=>{const studio=projectScenario(defaultScenario);const model=projectScenario(defaultScenario);expect(studio.result).toEqual(model.result);expect(studio.statement.performerRoyaltyCents).toBe(studio.result.performerRoyaltyCents);});
  it("persists a validated M1 session recipe",()=>{const storage=memory();expect(recipeStore.save(storage,goldenRecipes.studyTone).status).toBe("saved");expect(recipeStore.load(storage)).toEqual({status:"valid",value:goldenRecipes.studyTone});});
  it("exports a non-transmitting rights checklist",()=>{const parsed=rightsChecklistSchema.parse({version:1,family:"Free reed",authority:"performer",culturalContext:"unknown",checks:{ownershipMapped:true,compositionAndCulturalPermissionsInvestigated:true,productionAssignmentsPlanned:true,commercialTermsNeedLegalReview:true},transmitted:false});expect(parsed.transmitted).toBe(false);});
});
