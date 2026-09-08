import { describe, expect, it } from "vitest";
import manifestJson from "../../public/prototype-manifest.json";
import vercelConfig from "../../vercel.json";
import { prototypeManifest, prototypeManifestSchema } from "../../src/domain";

describe("deployment and honesty configuration", () => {
  it("uses the public manifest as the schema-validated single source", () => {
    expect(prototypeManifestSchema.parse(manifestJson)).toEqual(manifestJson);
    expect(prototypeManifest).toEqual(manifestJson);
  });

  it("declares the required static security headers", () => {
    const headers = Object.fromEntries(vercelConfig.headers[0].headers.map(({ key, value }) => [key, value]));
    expect(headers["Content-Security-Policy"]).toContain("connect-src 'self'");
    expect(headers["Content-Security-Policy"]).toContain("form-action 'self'");
    expect(headers["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(headers["Strict-Transport-Security"]).toBe("max-age=63072000; includeSubDomains; preload");
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
    expect(headers["Referrer-Policy"]).toBe("no-referrer");
  });
});
