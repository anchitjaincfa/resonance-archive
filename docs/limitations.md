# Limitations and non-goals

Resonance Archive is an early-stage, local-first prototype. Do not describe it as production-ready, fully secure, perfectly accurate, or compliant with a regulated-industry standard without a separately documented audit.

## Current boundaries

- CI uses `npm install` until a lockfile exists, then switches to `npm ci`.
- Typecheck, lint, unit, build, and E2E commands activate when matching package scripts exist. Absence is visible in logs and is not proof of quality.
- The app is static/local-first. Server runtimes and network calls from deterministic core modules are prohibited.
- Browser-local storage is neither a backup nor a security boundary.
- Fixture guards catch SSN-shaped values and non-reserved email domains; human review remains necessary.
- Determinism requires injected clocks, seeds, and identifiers. Guards catch common, not all, entropy sources.
- Security headers reduce common browser risks but do not replace threat modeling. The initial CSP permits inline code/styles for framework compatibility and should be tightened.
- Local Markdown links are checked; external links are not fetched.
- Binary artifacts are excluded from Git and should be generated or remotely hosted.

## Branch and release controls

The Main guard validates PRs targeting `main`, repository privacy, and policies. A GitHub ruleset must still require checks and block direct pushes; workflows cannot enforce settings by themselves.

## Remote-only workflow

Read the base SHA through GitHub's API, create a feature ref, create commits through the API, open a PR, wait for CI and review, merge explicitly, then delete the feature ref. Never commit credentials, personal data, generated exports, dependencies, or caches.
