import { z } from "zod";

export const sha256DigestSchema = z.string().regex(/^[a-f0-9]{64}$/);

function bytesToHex(bytes: Uint8Array): string {
  const alphabet = "0123456789abcdef";
  let output = "";
  for (const value of bytes) output += alphabet[value >>> 4] + alphabet[value & 15];
  return output;
}

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest("SHA-256", Uint8Array.from(bytes));
  return bytesToHex(new Uint8Array(digest));
}

export type VerificationResult = { verified: boolean; expected: string; computed: string; byteLength: number };

export async function verifySha256(bytes: Uint8Array, expectedDigest: string): Promise<VerificationResult> {
  const expected = sha256DigestSchema.parse(expectedDigest);
  const computed = await sha256Hex(bytes);
  return { verified: computed === expected, expected, computed, byteLength: bytes.byteLength };
}

export function createMutationDemo(bytes: Uint8Array, index = 0): Uint8Array {
  if (bytes.byteLength === 0) throw new Error("Cannot mutate an empty artifact");
  if (!Number.isInteger(index) || index < 0 || index >= bytes.byteLength) throw new RangeError("Mutation index is outside the artifact");
  const mutated = Uint8Array.from(bytes);
  mutated[index] ^= 1;
  return mutated;
}
