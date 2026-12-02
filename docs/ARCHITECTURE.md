# Architecture (M0)

Next.js App Router + TypeScript. `src/lib/ai/providers.ts` is the provider registry; `isServable` gates what the API may serve (simulated only). `src/lib/ai/validate.ts` validates input; `src/app/api/chat/route.ts` is the only endpoint. Credentials, when added, must remain server-side.

## Component status
| Component | Status |
|---|---|
| Dashboard / Command Center UI | Simulated, verified by build/lint/typecheck only (no browser test) |
| Provider registry, validation, chat endpoint | Implemented and verified (unit tests) |
| Security headers | Implemented, header values unverified at runtime by tests |
| CI, Dependabot | Implemented; CI unexecuted until pushed |
| Live providers (OpenAI, Anthropic, Google) | Requires external credentials; not implemented |
| Auth, DB, RLS, audit log | Planned (M1) |
| Rate limiting | Planned (M8) |

## Roadmap
M0 foundation → M1 auth/workspaces/RLS → M2 routing → M3 chat/Studio → M4 research → M5 memory/graph → M6 live intel → M7 automation → M8 hardening.
