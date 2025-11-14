## Guiding Principles
- Quality over speed: ship in small, verifiable increments
- Consistency: shared types, service layer, unified error handling
- Security first: secrets isolated, RLS on DB, rate limits
- Observability: telemetry from Day 1 (Sentry, Plausible)
- Test coverage pyramid: unit → integration → E2E

## Phase 0: Bootstrap & Standards
- Monorepo: Turborepo + pnpm workspaces (`apps/web`, `packages/shared`, `packages/ui`, `packages/config`)
- Versions (pin): Next.js 16, React 19, TypeScript 5.9, Drizzle 0.44, Vercel AI SDK 5.x, LangGraph 1.0, Supabase JS 2.81, React Flow 12.9
- Configs: ESLint + Prettier + TypeScript strict, Jest/Vitest, Playwright
- Git hooks: lint-staged, commitlint; CI: GitHub Actions (lint, typecheck, test, build)
- Env: `.env.local` (FE), `.env` (BE); never commit secrets
- Shared packages: `packages/shared` (types, constants, error contracts), `packages/config` (eslint/ts/jest)

## Phase 1: Foundations
- Supabase project: Postgres + Auth + pgvector; enable RLS
- DB migrations: create `founder_profiles`, `journey_maps`, `expert_advice`, `tasks`, `community_posts`, `comments`, `conversations`
- Service Layer: typed clients for API routes; unified `ApiError`
- Rate limiting: Upstash Redis utilities (sliding window)
- Monitoring: initialize Sentry (env tags) + Plausible

## Phase 2: Conversational Onboarding (Story 1.1)
- Backend: `POST /api/onboarding/chat` (Vercel AI SDK + Gemini); input validation (zod); JWT check; streaming SSE
- Memory: LangGraph Checkpointing; save snapshots to `conversations`
- Extraction: parse key fields (stage, goals, biggest_challenge) → persist `founder_profiles`
- Frontend `/onboarding`: chat UI with typing indicators, retry, progress; auth guard; resume on network recovery
- Redirect: completion triggers `/api/journey` job and routes to `/generating`
- Tests: unit for chat components; integration for route; E2E onboarding flow
- DoD: AC 1–6 in `docs/stories/1.1.conversational-onboarding-chat.md`

## Phase 3: Journey Generation
- Workflow: LangGraph `analyze → retrieve → generate → layout`; checkpointing enabled
- Expert retrieval: pgvector queries; cache with Upstash (TTL 300s)
- API: `POST /api/journey` → returns `JourneyMap`; rate limit 10/min per user
- Persistence: `journey_maps` branches JSONB with node positions and expert attributions
- Tests: integration for workflow; p95 generation <30s target

## Phase 4: Journey Canvas UI
- Component: `JourneyCanvas` (React Flow); zoom/pan, node click → details panel; branch selector
- Performance: memoization, lazy-load canvas; min 60fps with 20+ nodes
- Accessibility: keyboard nav; ARIA for nodes; focus management
- Tests: RTL unit tests; Playwright canvas interactions

## Phase 5: Expert Advice Retrieval
- API: `GET /experts?milestone=&category=` → list with `expert_name/company/advice/source`
- Embeddings: OpenAI `text-embedding-3-small`; batch pipeline; store vectors in pgvector
- Caching: Upstash Redis; ETag + Cache-Control on FE
- UI: advice cards; filters; context links from nodes
- Tests: integration latency <500ms; cache hit rate tracked

## Phase 6: Execution Checklists
- Generation: LangGraph generates 12-week tasks per branch
- API: `GET /checklist/[branchId]`, `POST /tasks`, `PATCH /tasks/{id}`
- UI: checklist view with progress bar, status colors, tips
- Realtime: Supabase Realtime for progress updates
- Tests: unit/integration; E2E task completion

## Phase 7: Community (Realtime)
- API: posts/comments CRUD with RLS
- Presence: PartyKit integration for online counts; fallback Supabase Realtime
- UI: feed, composer, post detail, comments; optimistic updates
- Tests: E2E posting and commenting; rate-limit feedback

## Phase 8: Polish, Performance, and Launch
- Performance: bundle budget <250KB initial; ISR for read-heavy pages
- Security: CSP headers; CORS domain allowlist; input validation across routes
- Observability: p50/p95 latency dashboards; error thresholds and alerts
- QA: full E2E suite; Lighthouse + axe-core accessibility
- CI/CD: build on main; preview deployments; gated prod deploy

## Project Structure (Initial)
- `apps/web` (Next.js App Router): pages `/onboarding`, `/generating`, `/journey/[id]`, `/community`, `/experts`
- `apps/web/app/api/*`: `onboarding/chat`, `journey`, `experts`, `community/posts`, `community/comments`, `tasks`
- `packages/shared`: types (FounderProfile, JourneyMap, Advice, Task, ApiError)
- `packages/ui`: shared components (ChatMessage, Composer, AdviceCard, BranchSelector, NodeDetailPanel)
- `packages/config`: eslint/ts/jest configs

## Coding Standards
- TypeScript strict everywhere; shared types only from `packages/shared`
- Service layer for all fetches; never fetch in components
- Unified error handling returning `ApiError`
- Env access via centralized config; no scattered `process.env`
- State: Zustand stores per feature; immutable updates

## Testing Strategy
- Unit: components/services; coverage gates in CI
- Integration: API routes + repositories (Drizzle)
- E2E: Playwright flows (onboarding → generating → journey; community posting)
- Accessibility: axe-core CI, manual screen reader passes

## Security & Compliance
- Auth: Supabase JWT verification middleware; FE guards
- RLS: tables locked to user rows; admin roles for moderation
- Rate limiting: Upstash Redis per-user per-endpoint
- CSP: strict sources; avoid `dangerouslySetInnerHTML`

## Observability & Metrics
- Sentry: FE/BE with env/release tags; sample rates
- Plausible: pageviews + custom events (canvas interactions)
- Metrics: API latency, error rates, cache hit ratio, slow queries
- Alerts: thresholds (error >1%, p95 >1s `/experts`, generation failures >2%)

## Milestones & Acceptance Gates
- M0: Monorepo + CI passes
- M1: Onboarding Story 1.1 AC met; E2E green
- M2: Journey generation p95 <30s; persisted map renders
- M3: Canvas performance 60fps; accessibility checks pass
- M4: Experts retrieval p95 <500ms; cache hit >60%
- M5: Checklists functional; realtime progress in UI
- M6: Community realtime with presence; moderation basics
- M7: Performance/observability/security gates; launch readiness

## Timeline (Indicative)
- Week 1–2: Foundations & Onboarding
- Week 3–4: Journey + Experts
- Week 5: Canvas & Checklists
- Week 6: Community
- Week 7: Polish, Performance, Accessibility
- Week 8: Beta → Production

## Immediate Next Steps (upon approval)
- Initialize monorepo + configs; set CI pipeline
- Provision Supabase + pgvector; author migrations
- Scaffold `/onboarding` backend route and minimal FE UI
- Add shared types and error contracts

## Notes on Versions in Docs
- PRD references Next.js 15; architecture specifies 16. Plan uses Next.js 16 + React 19 for App Router stability; can adjust to 15 if constraints require.

Please review and confirm. On approval, I will begin Phase 0 and deliver working increments with tests and preview deployments at each milestone.