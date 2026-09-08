# Resonance Archive — Product and Delivery Plan

> Vision prototype only. All people, specimens, institutions, metrics, orders, and statements are synthetic unless explicitly identified otherwise.

## Source brief
The September 7, 2026 Ideabrowser newsletter proposed a studio that partners with excellent musicians to capture rare instruments across their range and articulations, packages the recordings as plugins/sample libraries, pays performers royalties, and builds the leading catalog for niche instruments.

## Product thesis
The customer wedge is exclusive, deeply playable sound in native tunings with verifiable provenance. Ethical practice is the trust and access layer, not the primary purchase claim. The prototype demonstrates the future product and operating model; it does not claim that real recordings, partnerships, rights, payments, downloads, or traction exist.

## Users
- Media composers, producers, sound designers, educators, and institutional license buyers.
- Performers, instrument owners, community representatives, engineers, studios, curators, and rights administrators.
- Internal catalog, rights, audio-QC, release, finance, and support operators.

## Prototype feature surface
- Editorial home, discovery filters, sparse concept catalog, collaborator roles, pricing, rights methodology, roadmap, and disclosure manifest.
- One deep flagship instrument specimen with deterministic synthesized placeholder audio, articulation/velocity/round-robin maps, tuning comparison, waveform, provenance artifact, real SHA-256 verification, mutation demonstration, and printable record.
- Local-only concept library and one-panel indicative license selection. No payment credentials or purchase.
- Four-step instrument submission and rights-gate wizard that transmits nothing.
- Assumption-driven unit-economics model and projected performer statement using one shared calculation.
- Provenance JSON verifier, session recipe import/export, rights checklist export, scenario permalinks, built/not-built roadmap flags, keyboard-complete audio controls, reduced motion, responsive and printable views.

## Information architecture
- `/`, `/discover`, `/instruments/[id]`, `/instruments/[id]/provenance`
- `/verify`, `/lab/tuning`, `/submit`, `/library`, `/studio`, `/model`
- `/rights`, `/pricing`, `/roadmap`, `/about`, `/collaborators`
- `/manifest` and `/prototype-manifest.json`

## Honesty contract
- Synthetic identifiers match `SYN-[A-Z]{3}-dddd` and fabricated entities render an adjacent disclosure.
- No real-person likenesses, invented partnerships, testimonials, reviews, customers, revenue, sales, payout history, downloads, or claims that a real instrument was recorded.
- Audio is deliberately synthetic and labeled at the transport. Its generated PCM—not device output—is hashed.
- No authentication, backend, analytics, cross-origin runtime traffic, email capture, PII fields, payment details, or actual downloads.
- Model/studio numbers are derived from visible assumptions and labeled projected.
- A machine-readable manifest enumerates what is built, synthetic, simulated, deferred, and technically relaxed.

## Architecture
- One Next.js App Router application, TypeScript, Tailwind CSS v4, Zod, Vitest, Playwright, axe, npm.
- Explicit Next.js static export (`output: "export"`); every product route prerendered and no server route, middleware, or server action.
- Runtime deterministic mono 44.1-kHz 16-bit PCM engine in a Web Worker. Hashed path excludes random time, Web Audio rendering, and transcendentals; literal coefficients, exact integer PRNG, fixed rounding, cross-browser golden hashes.
- Playback uses Web Audio only after a user gesture. A/B buffers share a playhead with a short crossfade.
- Browser state is namespaced, size-capped, Zod-validated, versioned, and resettable. Scenario permalinks use query parameters.
- Static CSP and security headers deny cross-origin connections/forms/frames/objects. System fonts; no authored binaries or third-party runtime scripts.

## Visual system
Editorial paper surfaces use warm off-white, near-black ink, asymmetric grids, generous margins, serif system fonts, and fine rules. Listening surfaces use near-black studio panels, restrained brass accents, and verification green only for computed verification. Waveforms, envelope shapes, cent rulers, and signal diagrams derive from product data rather than copyrighted photography.

## Real-world business stage gates
1. G0 rights/format/cost: signed performer and owner grants, cultural consent where needed, union/studio/engineer assignments, lawyer review, real quotes, format decision, title-level unit economics.
2. G1 capture: documented range/layers/round robins/articulations, tuning, noise floor and environment, checked raw masters in two locations, blind mix-context evaluation.
3. G2 distribution: useful free cut-down instrument; target 1,000 downloads, 400 verified emails, and three independent demonstrations in 60 days before title two.
4. G3 paid title: merchant-of-record commerce, fulfillment and serials; target 250 paid units or $15k gross in 90 days, <5% refunds, <0.3 support tickets per unit, and first paid performer statement.
5. G4 repeatability: titles two through four, 30% lower per-title cost, <=10 weeks capture-to-ship, repeatable contract/SOP.
6. G5 catalog leverage: bundles and institutional licensing; membership only after 15+ titles. Marketplace deferred.

## Commercial principles
Pay a guaranteed market-rate session fee plus a defined percentage of Net Receipts. Define deductions narrowly; use a payout accrual floor, statement cadence, sunset or buyout mechanism, assignment terms, tax/FX rails, and auditability. Preserve an append-only royalty ledger in production.

## Milestones
- M0 contracts, scaffold, design system, guards, CI, and a required-check branch-protection ruleset before merge.
- M1 deterministic engine, goldens, provenance schema and economics calculator.
- M2 Tier-A experiences.
- M3 Tier-B catalog/library/studio/model.
- M4 Tier-C content, verifier, manifest and roadmap.
- M5 single-owner integration, accessibility, responsiveness, bundle and honesty audit.
- M6 Vercel production deploy and live verification.

## Review protocol
Every milestone must pass CI before Claude review. Claude checks truthfulness, value-level contracts across lanes, guard tripwires, scope, networking/server/binary boundaries, accessibility, and independently verifiable acceptance criteria. Verdicts live in `reviews/Mn.md`; BLOCK findings are fixed before the next milestone.

## Definition of done
Typecheck, lint, unit, build, Chromium e2e, route-wide axe, all guards and their tripwires, cross-browser golden hashes, manifest parity, route integrity, synthetic disclosures, identical scenario results between model and studio, prerendered product routes, production HTTP 200, security headers, and a live public Vercel URL backed by the private repository.
