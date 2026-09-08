# Limitations and non-goals

Resonance Archive is an early-stage, local-first prototype. Do not describe it as production-ready, fully secure, perfectly accurate, or compliant with a regulated-industry standard without a separately documented audit.

## Current boundaries

- Before `package.json` exists, CI reports documentation-only scaffold mode. Once it exists, an npm lockfile and every required typecheck, lint, unit, build, E2E, and axe script are mandatory.
- The app is static/local-first. Server routes, middleware, server actions, request-bound Next.js APIs, and runtime networking are prohibited.
- Browser-local storage is neither a backup nor a security boundary.
- Synthetic-ID and adjacent-disclosure guards catch mechanical violations; human review remains necessary.
- Determinism requires injected clocks, seeds, and identifiers. Guards catch common, not all, entropy sources.
- Security headers reduce common browser risks but do not replace threat modeling. The initial CSP permits inline code/styles for framework compatibility and should be tightened.
- Authored binary artifacts are excluded from Git. Deterministic media must be generated from source.

## Branch and release controls

The Main guard validates PRs targeting `main`, repository privacy, repository policy, and tripwires. Before M0 merges, a repository administrator must configure a ruleset that requires the CI and Main guard checks and blocks direct pushes. Workflows cannot enforce those repository settings.

## Remote-only workflow

Read the base SHA through GitHub's API, create a feature ref, create commits through the API, open a PR, wait for CI and review, merge explicitly, then delete the feature ref. Never commit credentials, personal data, generated exports, dependencies, or caches.
