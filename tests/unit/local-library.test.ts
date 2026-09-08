import { describe, expect, it } from "vitest";
import { emptyLocalLibrary, licenseKindSchema, localLibraryStore } from "../../src/domain/local-library";

const memory=()=>{const data=new Map<string,string>();return{getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value);},removeItem:(key:string)=>{data.delete(key);}};};
describe("local concept library",()=>{
  it("round-trips through the canonical versioned store",()=>{const storage=memory();expect(localLibraryStore.save(storage,emptyLocalLibrary).status).toBe("saved");expect(localLibraryStore.load(storage)).toEqual({status:"valid",value:{entries:[]}});});
  it("accepts only indicative license kinds",()=>{expect(licenseKindSchema.safeParse("professional").success).toBe(true);expect(licenseKindSchema.safeParse("ownership").success).toBe(false);});
  it("rejects malformed synthetic specimen IDs",()=>{expect(()=>localLibraryStore.save(memory(),{entries:[{specimenId:"real-1",license:"personal"}]})).toThrow();});
});
