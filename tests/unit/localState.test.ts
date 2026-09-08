import { z } from "zod";
import { describe, expect, it } from "vitest";
import { createLocalStateStore, type StorageLike } from "../../src/state";

class MemoryStorage implements StorageLike { data = new Map<string,string>(); getItem(key:string){return this.data.get(key) ?? null;} setItem(key:string,value:string){this.data.set(key,value);} removeItem(key:string){this.data.delete(key);} }
const schema = z.object({ selected: z.array(z.string()).max(3) });
describe("versioned local state", () => {
  it("round-trips validated namespaced state", () => { const storage=new MemoryStorage(); const store=createLocalStateStore({key:"library",version:1,schema}); expect(store.save(storage,{selected:["SYN-HRM-0001"]}).status).toBe("saved"); expect(store.storageKey).toBe("resonance-archive:library:v1"); expect(store.load(storage)).toEqual({status:"valid",value:{selected:["SYN-HRM-0001"]}}); });
  it("rejects oversized state without writing it", () => { const storage=new MemoryStorage(); const store=createLocalStateStore({key:"library",version:1,schema,maxBytes:20}); expect(store.save(storage,{selected:["SYN-HRM-0001"]})).toMatchObject({status:"rejected",reason:"oversize"}); expect(storage.data.size).toBe(0); });
  it("rejects malformed, stale, and schema-invalid payloads", () => { const storage=new MemoryStorage(); const store=createLocalStateStore({key:"library",version:2,schema}); storage.setItem(store.storageKey,"{"); expect(store.load(storage)).toEqual({status:"invalid",reason:"malformed"}); storage.setItem(store.storageKey,JSON.stringify({version:1,value:{selected:[]}})); expect(store.load(storage)).toEqual({status:"invalid",reason:"version"}); storage.setItem(store.storageKey,JSON.stringify({version:2,value:{selected:[1]}})); expect(store.load(storage)).toEqual({status:"invalid",reason:"schema"}); });
});
