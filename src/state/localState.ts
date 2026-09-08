import type { z } from "zod";

export const LOCAL_STATE_NAMESPACE = "resonance-archive";
export const DEFAULT_MAX_STATE_BYTES = 64 * 1024;

export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export type LoadResult<T> = { status: "empty" } | { status: "valid"; value: T } | { status: "invalid"; reason: "oversize" | "malformed" | "version" | "schema" };
export type SaveResult = { status: "saved"; bytes: number } | { status: "rejected"; reason: "oversize"; bytes: number };

type StoreOptions<T> = { key: string; version: number; schema: z.ZodType<T>; maxBytes?: number };

export function createLocalStateStore<T>({ key, version, schema, maxBytes = DEFAULT_MAX_STATE_BYTES }: StoreOptions<T>) {
  if (!/^[a-z][a-z0-9-]*$/.test(key)) throw new Error("State keys must be lowercase namespaced segments");
  if (!Number.isInteger(version) || version < 1) throw new Error("State versions must be positive integers");
  const storageKey = `${LOCAL_STATE_NAMESPACE}:${key}:v${version}`;
  const byteLength = (value: string) => new TextEncoder().encode(value).byteLength;

  return {
    storageKey,
    load(storage: StorageLike): LoadResult<T> {
      const raw = storage.getItem(storageKey);
      if (raw === null) return { status: "empty" };
      if (byteLength(raw) > maxBytes) return { status: "invalid", reason: "oversize" };
      let parsed: unknown;
      try { parsed = JSON.parse(raw); } catch { return { status: "invalid", reason: "malformed" }; }
      if (!parsed || typeof parsed !== "object" || !("version" in parsed) || parsed.version !== version) return { status: "invalid", reason: "version" };
      if (!("value" in parsed)) return { status: "invalid", reason: "schema" };
      const result = schema.safeParse(parsed.value);
      return result.success ? { status: "valid", value: result.data } : { status: "invalid", reason: "schema" };
    },
    save(storage: StorageLike, value: T): SaveResult {
      const validated = schema.parse(value);
      const serialized = JSON.stringify({ version, value: validated });
      const bytes = byteLength(serialized);
      if (bytes > maxBytes) return { status: "rejected", reason: "oversize", bytes };
      storage.setItem(storageKey, serialized);
      return { status: "saved", bytes };
    },
    reset(storage: StorageLike): void { storage.removeItem(storageKey); },
  };
}
