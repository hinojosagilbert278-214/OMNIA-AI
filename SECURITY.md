# Security Policy

Report vulnerabilities privately via GitHub Security Advisories on this repository. Do not open public issues for vulnerabilities.

## M0 controls (verified by automated tests in `tests/`)
- `/api/chat` is disabled unless `OMNIA_SIMULATION_ENABLED=true`.
- Only the `omnia-sim` provider is servable; live providers are rejected (403) and no network calls are made.
- Strict body validation: content-type, 8 KB body cap, 4000-char message cap, unknown fields rejected.
- Responses are `Cache-Control: no-store`.
- Security headers (CSP, nosniff, frame deny) set in `next.config.mjs`.
- CI actions pinned to commit SHAs; `npm audit`, Dependabot enabled; `.env*` git-ignored.

## Known gaps
No authentication, tenant isolation, rate limiting, or production infrastructure (planned M1/M8). CSP allows `'unsafe-inline'` scripts (Next.js inline bootstrap) pending nonce-based CSP. Not production-ready.
