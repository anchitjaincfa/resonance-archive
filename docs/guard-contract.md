# Repository guard contract

The policy guard is scaffold-aware. Structural rules apply to every commit. Application checks activate as soon as `package.json` is tracked.

## Required npm contract

An application commit must include an npm lockfile and non-placeholder `typecheck`, `lint`, `test:unit`, `build`, `test:e2e`, and `test:axe` scripts. CI uses `npm ci`, runs all six commands, and installs Playwright Chromium before the browser checks.

A Next.js application must set `output: "export"` in `next.config.*`. Route handlers, middleware, server actions, request-bound `next/headers`, authored binaries, and runtime networking primitives are rejected.

## Synthetic data

Synthetic identifiers must use `SYN-[A-Z]{3}-dddd`. Each occurrence in application code or JSON needs a nearby `synthetic`, `fabricated`, or `SyntheticDisclosure` marker. This supplements human truthfulness review.

## Manifest parity

When `public/prototype-manifest.json` is added, its `routes` array must cover every planned route. Each entry needs `path` and `status` (`built` or `deferred`). Every App Router page must be built in the manifest; every built route must have a page, except the static manifest itself.

Run `node scripts/guards/check.mjs --self-test` and `node scripts/guards/check.mjs` locally.
