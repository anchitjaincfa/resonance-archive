# Repository guard contract

Structural policy applies on every commit; application checks activate with `package.json`.

An application requires a lockfile and real `typecheck`, `lint`, `test:unit`, `build`, `test:e2e`, and `test:axe` scripts. Next.js must use `output: "export"`, track `next-env.d.ts`, and import Tailwind v4 from the global stylesheet. CI builds once, verifies `out/`, and runs route/link and axe checks against that exported artifact.

Server routes, middleware, server actions, request-bound `next/headers`, runtime networking, render-time clocks, direct synthetic-ID instrument links, and authored binaries are rejected. Synthetic identifiers use `SYN-[A-Z]{3}-dddd` with a nearby disclosure.

The public JSON manifest is canonical and schema-validated by the domain layer. Its route states are `built`, `scaffold`, or `deferred`; scaffold/deferred details must say so. App pages, concrete product routes, and active manifest routes must remain bidirectionally consistent. Embedded tripwires prove the failure paths.
