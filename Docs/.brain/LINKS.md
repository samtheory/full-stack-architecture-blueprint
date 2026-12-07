# Explicit concept links

Edges for humans and Graphify. Prefer these over inventing new relationships.

Relation types: `teaches`, `uses`, `implements`, `contrasts`, `contains`, `depends-on`, `demonstrates`.

## Project → architecture

| From | Relation | To | Note |
|------|----------|----|------|
| Project Blueprint | contains | Monorepo Structure | Proposed apps/packages |
| Project Blueprint | contains | Tooling Stack | pnpm, Turborepo, Vitest, etc. |
| Project Blueprint | contains | Hono Backend API | Validation, DI, errors, logging |
| Project Blueprint | contains | Database Adapter Package | libSQL / MariaDB / PostgreSQL |
| Learning Path | uses | Vertical Slice | First runnable story |
| Learning Path | uses | Walkthrough | Ordered implementation steps |
| Learning Path | uses | Architecture Course | Narrative curriculum in Docs/knowledge/COURSE.md |
| Learning Path | uses | Career Course | Full stack + platform + soft skills + CTO plans |
| Career Course | contains | Career Course Plan | Phased lesson implementation |
| Career Course | uses | Architecture Course | Architecture depth stays in knowledge/ |
| Career Course | teaches | Foundations HTTP | Wave 1.1 |
| Career Course | teaches | TypeScript for Architects | Wave 1.1 |
| Career Course | teaches | Git Workflows | Wave 1.1 |
| Career Course | teaches | Debugging Discipline | Wave 1.1 |
| Foundations HTTP | depends-on | TypeScript for Architects | Contracts at HTTP edge |
| Debugging Discipline | uses | Git Workflows | bisect / revert |
| Debugging Discipline | uses | Foundations HTTP | status + request_id |
| Career Course | teaches | What Architecture Is | Wave 1.2 |
| Career Course | teaches | Quality Attributes NFRs | Wave 1.2 |
| Career Course | teaches | C4 Model | Wave 1.2 |
| Career Course | teaches | Capacity Planning | Wave 1.2 |
| Knowledge Tracks Index | uses | Architecture Course | Links COURSE tracks A–G |
| What Architecture Is | depends-on | Quality Attributes NFRs | NFRs drive decisions |
| C4 Model | demonstrates | Project Blueprint | L1/L2 map to apps/packages |
| Capacity Planning | depends-on | Quality Attributes NFRs | Targets before sizing |
| Career Course | teaches | Architecture Capstone C4 ADR | Phase 1.3 |
| Architecture Capstone C4 ADR | uses | C4 Model | L1/L2 deliverables |
| Architecture Capstone C4 ADR | uses | Project Blueprint | Container map |
| Architecture Capstone C4 ADR | uses | Architecture Course | Styles judgment before ADR |
| Career Course | teaches | Bun Runtime Course | Phase 2.1 |
| Career Course | teaches | Hono Hello Course | Phase 2.1 |
| Career Course | teaches | Hono Routing Middleware Course | Phase 2.1 |
| Hono Hello Course | depends-on | Bun Runtime Course | Runtime entry |
| Hono Routing Middleware Course | depends-on | Hono Hello Course | createApp mounts |
| Hono Hello Course | demonstrates | Hono Backend API | clouds/market-place-server |
| Career Course | teaches | Zod Validation Course | Phase 2.2 |
| Career Course | teaches | Hono Error Model Course | Phase 2.2 |
| Career Course | teaches | Auth Session JWT Course | Phase 2.2 |
| Zod Validation Course | depends-on | Hono Routing Middleware Course | Parse at route edge |
| Hono Error Model Course | depends-on | Zod Validation Course | Map VALIDATION → 400 |
| Auth Session JWT Course | depends-on | Hono Error Model Course | 401/403 envelope |
| Auth Session JWT Course | uses | Auth Session Example | Docs/examples/auth-session |
| Career Course | teaches | Composition Root DI Course | Phase 2.3 |
| Career Course | teaches | Workers Queues Course | Phase 2.3 |
| Career Course | teaches | API Versioning Course | Phase 2.3 |
| Composition Root DI Course | demonstrates | createApp() | Expand CreateAppDeps |
| Composition Root DI Course | uses | Dependency Injection | Manual DI |
| Workers Queues Course | depends-on | Composition Root DI Course | Worker shares ports |
| API Versioning Course | depends-on | Hono Routing Middleware Course | /v1 mounts |
| Career Course | teaches | Uploads Webhooks Course | Phase 2.4 |
| Career Course | teaches | Rate Limits Idempotency Course | Phase 2.4 |
| Career Course | teaches | Testing Hono Course | Phase 2.4 |
| Career Course | teaches | Hono Observability Course | Phase 2.4 |
| Career Course | teaches | Bun CTO Course | Phase 2.4 |
| Uploads Webhooks Course | depends-on | Workers Queues Course | Async webhook handling |
| Rate Limits Idempotency Course | depends-on | Foundations HTTP | Headers / 429 |
| Testing Hono Course | depends-on | Composition Root DI Course | Fake deps |
| Hono Observability Course | depends-on | Hono Error Model Course | requestId on errors |
| Bun CTO Course | depends-on | Bun Runtime Course | Local vs prod ADR |
| Career Course | teaches | React Mental Model Course | Phase 3.1 |
| Career Course | teaches | React Hooks State Course | Phase 3.1 |
| Career Course | teaches | React Data Fetching Course | Phase 3.1 |
| React Mental Model Course | uses | React Modern Rendering Model | knowledge deep dive |
| React Hooks State Course | depends-on | React Mental Model Course | State after render model |
| React Data Fetching Course | depends-on | React Hooks State Course | Server vs UI state |
| React Data Fetching Course | depends-on | Hono Hello Course | /v1 API client |
| Career Course | teaches | Next App Router Course | Phase 3.2 |
| Career Course | teaches | RSC Client Components Course | Phase 3.2 |
| Career Course | teaches | Forms Mutations Course | Phase 3.2 |
| Next App Router Course | depends-on | React Mental Model Course | Routing after React basics |
| RSC Client Components Course | depends-on | Next App Router Course | app/ defaults |
| Forms Mutations Course | depends-on | React Data Fetching Course | Mutations + cache |
| Forms Mutations Course | depends-on | Zod Validation Course | Shared contracts |
| Career Course | teaches | FSD Feature Folders Course | Phase 3.3 |
| Career Course | teaches | Frontend Performance Course | Phase 3.3 |
| Career Course | teaches | A11y i18n Course | Phase 3.3 |
| FSD Feature Folders Course | depends-on | Next App Router Course | Thin routes |
| FSD Feature Folders Course | related-to | Feature-Sliced Design (FSD) | Knowledge depth |
| Frontend Performance Course | depends-on | RSC Client Components Course | JS boundaries |
| Frontend Performance Course | depends-on | React Data Fetching Course | Waterfalls |
| A11y i18n Course | depends-on | Forms Mutations Course | Form a11y |
| Career Course | teaches | Auth UX BFF Course | Phase 3.4 |
| Career Course | teaches | CTO SPA Next Mobile Course | Phase 3.4 |
| Auth UX BFF Course | depends-on | Auth Session JWT Course | Server verifies |
| Auth UX BFF Course | related-to | BFF Knowledge | Client façade |
| CTO SPA Next Mobile Course | depends-on | Auth UX BFF Course | Shell + auth |
| CTO SPA Next Mobile Course | related-to | Project Blueprint | Default apps |
| Career Course | teaches | SQL Core Course | Phase 4.1 |
| Career Course | teaches | Postgres Essentials Course | Phase 4.1 |
| Career Course | teaches | MariaDB Differences Course | Phase 4.1 |
| SQL Core Course | related-to | Database Adapter Package | Port preview |
| Postgres Essentials Course | depends-on | SQL Core Course | Types after model |
| MariaDB Differences Course | depends-on | Postgres Essentials Course | Dialect contrast |
| MariaDB Differences Course | related-to | Database Adapter Package | Multi-engine |
| Career Course | teaches | SQLite libSQL Course | Phase 4.2 |
| Career Course | teaches | Migrations Course | Phase 4.2 |
| Career Course | teaches | Indexes EXPLAIN Course | Phase 4.2 |
| SQLite libSQL Course | depends-on | SQL Core Course | Embedded SQL |
| SQLite libSQL Course | related-to | libSQL Adapter | Walkthrough 07 |
| Migrations Course | depends-on | Postgres Essentials Course | Server DDL |
| Indexes EXPLAIN Course | depends-on | Migrations Course | Indexes as migrations |
| Indexes EXPLAIN Course | related-to | Capacity Planning | Realistic cardinality |
| Career Course | teaches | Transactions Isolation Course | Phase 4.3 |
| Career Course | teaches | Port Adapters DB Course | Phase 4.3 |
| Transactions Isolation Course | depends-on | SQL Core Course | Multi-write integrity |
| Port Adapters DB Course | depends-on | Transactions Isolation Course | UoW on ports |
| Port Adapters DB Course | related-to | Database Adapter Package | ADR 0002 |
| Port Adapters DB Course | related-to | Dependency Inversion | Ports inward |
| Career Course | teaches | Backups HA Course | Phase 4.4 |
| Career Course | teaches | CTO Engine Pick Course | Phase 4.4 |
| Backups HA Course | depends-on | Postgres Essentials Course | Prod SoR ops |
| Backups HA Course | related-to | Capacity Planning | Replicas vs scale |
| CTO Engine Pick Course | depends-on | Port Adapters DB Course | Driver matrix |
| CTO Engine Pick Course | depends-on | Backups HA Course | Ops in engine choice |
| Career Course | teaches | Containers Course | Phase 5.1 |
| Career Course | teaches | Dockerfile Course | Phase 5.1 |
| Career Course | teaches | Compose Local Course | Phase 5.1 |
| Containers Course | related-to | Project Blueprint | Runtime packaging |
| Dockerfile Course | depends-on | Containers Course | Image recipe |
| Compose Local Course | depends-on | Containers Course | Multi-service local |
| Compose Local Course | related-to | Postgres Essentials Course | infra/ Postgres |
| Career Course | teaches | Networks Volumes Healthchecks Course | Phase 5.2 |
| Career Course | teaches | K8s Mental Model Course | Phase 5.2 |
| Career Course | teaches | Deployments Services Course | Phase 5.2 |
| Networks Volumes Healthchecks Course | depends-on | Compose Local Course | Compose depth |
| K8s Mental Model Course | depends-on | Containers Course | Orchestration |
| Deployments Services Course | depends-on | K8s Mental Model Course | Workload objects |
| Deployments Services Course | depends-on | Dockerfile Course | Image to roll |
| Career Course | teaches | Ingress Config Secrets Course | Phase 5.3 |
| Career Course | teaches | Terraform Basics Course | Phase 5.3 |
| Career Course | teaches | Terraform Modules Course | Phase 5.3 |
| Ingress Config Secrets Course | depends-on | Deployments Services Course | Edge to Service |
| Terraform Basics Course | depends-on | K8s Mental Model Course | Cloud foundation |
| Terraform Modules Course | depends-on | Terraform Basics Course | Reuse + envs |
| Career Course | teaches | GitOps Course | Phase 5.4 |
| Career Course | teaches | CTO Compose K8s PaaS Course | Phase 5.4 |
| GitOps Course | depends-on | Deployments Services Course | Reconcile apps |
| GitOps Course | related-to | Terraform Modules Course | App vs foundation |
| CTO Compose K8s PaaS Course | depends-on | GitOps Course | CD model choice |
| CTO Compose K8s PaaS Course | depends-on | Compose Local Course | Local always |
| Career Course | teaches | Pipeline Anatomy Course | Phase 6.1 |
| Career Course | teaches | Lint Type Test Course | Phase 6.1 |
| Career Course | teaches | Build Artifacts Course | Phase 6.1 |
| Pipeline Anatomy Course | related-to | GitOps Course | CI vs CD |
| Lint Type Test Course | depends-on | Pipeline Anatomy Course | Verify stage |
| Build Artifacts Course | depends-on | Lint Type Test Course | Gate then build |
| Build Artifacts Course | depends-on | Dockerfile Course | Image recipe |
| Career Course | teaches | Environments Secrets Course | Phase 6.2 |
| Career Course | teaches | Preview Envs Course | Phase 6.2 |
| Career Course | teaches | Release Strategies Course | Phase 6.2 |
| Environments Secrets Course | depends-on | Build Artifacts Course | Promote digest |
| Preview Envs Course | depends-on | Environments Secrets Course | Ephemeral stage |
| Release Strategies Course | depends-on | Environments Secrets Course | Prod traffic |
| Release Strategies Course | related-to | Deployments Services Course | Rolling updates |
| Career Course | teaches | Monorepo Turborepo CI Course | Phase 6.3 |
| Career Course | teaches | Supply Chain Security Course | Phase 6.3 |
| Monorepo Turborepo CI Course | depends-on | Lint Type Test Course | Task graph |
| Monorepo Turborepo CI Course | related-to | Tooling Stack | pnpm + Turbo |
| Supply Chain Security Course | depends-on | Build Artifacts Course | Sign digests |
| Supply Chain Security Course | depends-on | Monorepo Turborepo CI Course | Lockfile CI |
| Career Course | teaches | DORA Metrics Course | Phase 6.4 |
| DORA Metrics Course | depends-on | Release Strategies Course | Fail/restore path |
| DORA Metrics Course | depends-on | Pipeline Anatomy Course | Measurable stages |
| DORA Metrics Course | related-to | Supply Chain Security Course | Integrity incidents |
| Career Course | teaches | Threat Modeling Course | Phase 7.1 |
| Career Course | teaches | Authn Authz RLS Course | Phase 7.1 |
| Career Course | teaches | Secrets Management Course | Phase 7.1 |
| Career Course | teaches | OWASP Hono Next Course | Phase 7.1 |
| Threat Modeling Course | depends-on | Auth Session JWT Course | Spoofing threats |
| Authn Authz RLS Course | depends-on | Auth Session JWT Course | Session/JWT baseline |
| Authn Authz RLS Course | depends-on | Threat Modeling Course | STRIDE before controls |
| Secrets Management Course | depends-on | Environments Secrets Course | CI injection |
| Secrets Management Course | related-to | Ingress Config Secrets Course | Runtime inject |
| OWASP Hono Next Course | depends-on | Threat Modeling Course | Insecure design |
| OWASP Hono Next Course | depends-on | Authn Authz RLS Course | A01 A07 |
| OWASP Hono Next Course | depends-on | Secrets Management Course | A02 |
| OWASP Hono Next Course | related-to | Supply Chain Security Course | A06 A08 |
| Career Course | teaches | Logs Metrics Traces Course | Phase 7.2 |
| Career Course | teaches | Structured Logging Course | Phase 7.2 |
| Career Course | teaches | RED USE Metrics Course | Phase 7.2 |
| Career Course | teaches | Distributed Tracing Course | Phase 7.2 |
| Career Course | teaches | SLOs Error Budgets Course | Phase 7.2 |
| Logs Metrics Traces Course | depends-on | Hono Observability Course | Edge hooks |
| Structured Logging Course | depends-on | Logs Metrics Traces Course | Triad context |
| Structured Logging Course | depends-on | Hono Observability Course | Middleware sketch |
| RED USE Metrics Course | depends-on | Logs Metrics Traces Course | Metrics pillar |
| Distributed Tracing Course | depends-on | Logs Metrics Traces Course | Traces pillar |
| SLOs Error Budgets Course | depends-on | RED USE Metrics Course | SLIs from RED |
| SLOs Error Budgets Course | related-to | DORA Metrics Course | MTTR / CFR |
| Career Course | teaches | Testing Pyramid Course | Phase 7.3 |
| Career Course | teaches | Unit Seams Course | Phase 7.3 |
| Career Course | teaches | Integration Tests Course | Phase 7.3 |
| Career Course | teaches | Contract Tests Course | Phase 7.3 |
| Career Course | teaches | Load Soak Course | Phase 7.3 |
| Testing Pyramid Course | depends-on | Lint Type Test Course | CI gates |
| Testing Pyramid Course | related-to | Monorepo Turborepo CI Course | Filters |
| Unit Seams Course | depends-on | Testing Pyramid Course | Bottom layer |
| Integration Tests Course | depends-on | Testing Pyramid Course | Mid layer |
| Contract Tests Course | depends-on | Zod Validation Course | Shared schemas |
| Contract Tests Course | depends-on | Testing Pyramid Course | Pyramid slot |
| Load Soak Course | depends-on | RED USE Metrics Course | Thresholds |
| Load Soak Course | depends-on | SLOs Error Budgets Course | Pass criteria |
| Career Course | teaches | Tech Spec Course | Phase 8.1 |
| Career Course | teaches | ADRs Course | Phase 8.1 |
| Career Course | teaches | RFCs Course | Phase 8.1 |
| Career Course | teaches | Estimation Course | Phase 8.1 |
| Career Course | teaches | Incident Command Course | Phase 8.1 |
| Tech Spec Course | related-to | Architecture Capstone C4 ADR | Specs vs decisions |
| ADRs Course | depends-on | Tech Spec Course | Extract sticky choices |
| ADRs Course | uses | Architecture Capstone C4 ADR | Practice set |
| RFCs Course | depends-on | Tech Spec Course | Proposal depth |
| RFCs Course | related-to | ADRs Course | Accepted → ADR |
| Estimation Course | depends-on | Tech Spec Course | Unknowns from spec |
| Incident Command Course | depends-on | SLOs Error Budgets Course | When to declare |
| Incident Command Course | related-to | DORA Metrics Course | MTTR / CFR |
| Career Course | teaches | Written Comms Course | Phase 8.2 |
| Career Course | teaches | Feedback Course | Phase 8.2 |
| Career Course | teaches | Mentoring Course | Phase 8.2 |
| Career Course | teaches | Conflict Course | Phase 8.2 |
| Written Comms Course | related-to | Tech Spec Course | Durable writing |
| Written Comms Course | related-to | Incident Command Course | Status cadence |
| Feedback Course | depends-on | Written Comms Course | Clear asks |
| Mentoring Course | depends-on | Feedback Course | Growth loops |
| Conflict Course | depends-on | RFCs Course | Options on paper |
| Conflict Course | depends-on | ADRs Course | Sticky decisions |
| Conflict Course | related-to | Feedback Course | Separate people vs design |
| Career Course | teaches | Cross Team Course | Phase 8.3 |
| Career Course | teaches | Interviewing Course | Phase 8.3 |
| Career Course | teaches | Psych Safety Course | Phase 8.3 |
| Cross Team Course | depends-on | Contract Tests Course | Seam artifacts |
| Cross Team Course | related-to | RFCs Course | Cross-team proposals |
| Interviewing Course | depends-on | Feedback Course | Evidence language |
| Interviewing Course | related-to | Mentoring Course | Onboarding handoff |
| Psych Safety Course | depends-on | Conflict Course | Safe dissent |
| Psych Safety Course | related-to | Incident Command Course | Blameless restore |
| Psych Safety Course | related-to | Interviewing Course | Culture add bar |
| Career Course | teaches | CTO Owns Course | Phase 9.1 |
| Career Course | teaches | Tech Strategy Course | Phase 9.1 |
| Career Course | teaches | Build Vs Buy Course | Phase 9.1 |
| CTO Owns Course | related-to | Tech Strategy Course | Role then strategy |
| Tech Strategy Course | depends-on | CTO Owns Course | Stage fit |
| Tech Strategy Course | related-to | ADRs Course | Principles → decisions |
| Build Vs Buy Course | depends-on | Tech Strategy Course | Portfolio bets |
| Build Vs Buy Course | related-to | CTO Compose K8s PaaS Course | Buy compute |
| Career Course | teaches | Org Design Course | Phase 9.2 |
| Career Course | teaches | Hiring Leveling Course | Phase 9.2 |
| Career Course | teaches | Vendors Cloud Course | Phase 9.2 |
| Org Design Course | depends-on | Tech Strategy Course | Org follows strategy |
| Org Design Course | related-to | Cross Team Course | Seams |
| Hiring Leveling Course | depends-on | Org Design Course | Roles from topology |
| Hiring Leveling Course | depends-on | Interviewing Course | Loops/scorecards |
| Vendors Cloud Course | depends-on | Build Vs Buy Course | What you rented |
| Vendors Cloud Course | related-to | Environments Secrets Course | OIDC / IAM |
| Vendors Cloud Course | related-to | Secrets Management Course | Access posture |
| Career Course | teaches | FinOps Course | Phase 9.3 |
| Career Course | teaches | Risk Compliance Course | Phase 9.3 |
| Career Course | teaches | Board CEO Comms Course | Phase 9.3 |
| FinOps Course | depends-on | Vendors Cloud Course | Spend visibility |
| FinOps Course | related-to | Tech Strategy Course | Cost of delay |
| Risk Compliance Course | depends-on | ADRs Course | Decision insurance |
| Risk Compliance Course | related-to | OWASP Hono Next Course | Security risks |
| Board CEO Comms Course | depends-on | Written Comms Course | BLUF |
| Board CEO Comms Course | depends-on | FinOps Course | Cost narrative |
| Board CEO Comms Course | depends-on | Risk Compliance Course | Risk narrative |
| Board CEO Comms Course | related-to | DORA Metrics Course | Delivery health |
| Career Course | teaches | CTO Marketplace Capstone | Phase 9.4 |
| CTO Marketplace Capstone | depends-on | Tech Strategy Course | Portfolio |
| CTO Marketplace Capstone | depends-on | Org Design Course | Staffing shape |
| CTO Marketplace Capstone | depends-on | FinOps Course | Spend narrative |
| CTO Marketplace Capstone | depends-on | Risk Compliance Course | Risk register |
| CTO Marketplace Capstone | depends-on | Board CEO Comms Course | Exec pack |
| CTO Marketplace Capstone | related-to | Architecture Capstone C4 ADR | C4 deliverable |
| Walkthrough | contains | Monorepo Setup Step | Step 01 |
| Walkthrough | demonstrates | Monorepo Structure | Built in steps 01–02 |
| Vertical Slice | demonstrates | Dependency Inversion | Domain independent of Hono/UI/DB |
| Vertical Slice | demonstrates | Adapter | DB vendor adapters |
| Vertical Slice | demonstrates | Repository | Optional persistence port |

## Styles → when

| From | Relation | To | Note |
|------|----------|----|------|
| Layered Architecture | contrasts | Hexagonal Architecture | Direction of dependencies |
| Hexagonal Architecture | teaches | Port and Adapter Boundary | Ports = interfaces |
| Clean Architecture | uses | Dependency Inversion | Inner domain, outer frameworks |
| Modular Monolith | contrasts | Microservices | Deploy unit vs module boundary |
| Microservices | contrasts | Modular Monolith | Network cost vs isolation |

## SOLID → patterns

| From | Relation | To | Note |
|------|----------|----|------|
| Dependency Inversion | uses | Dependency Injection | DI is a delivery mechanism for DIP |
| Dependency Inversion | uses | Adapter | Adapters sit at the edge |
| Open-Closed | uses | Strategy | Swap behavior without editing callers |
| Interface Segregation | contrasts | Repository | Fat repos violate ISP |
| Liskov Substitution | depends-on | Adapter | Vendor adapters must honor the port contract |
| Single Responsibility | teaches | Hono Backend API | Route ≠ use-case ≠ persistence |

## Frontend

| From | Relation | To | Note |
|------|----------|----|------|
| React Modern Rendering Model | contrasts | Legacy Class Lifecycle | Legacy is comparison-only |
| Next.js Web App | depends-on | Shared Domain Package | No business rules in JSX |
| Capacitor Mobile App | depends-on | Shared Domain Package | Same use-cases as web where practical |
| Capacitor Mobile Course | teaches | Capacitor Mobile App | Backlog B2 FE-13 |
| Design Systems UI Course | uses | Capacitor Mobile App | Shared `packages/ui` client primitives |
| Integration Patterns Course | depends-on | Rate Limits Idempotency Course | Sync/async + idempotent edges |
| Evolutionary Fitness Course | depends-on | Architecture Capstone C4 ADR | Fitness protects claimed boundaries |
| Optimistic UI Sync Example | uses | Observer | Local state / invalidation patterns |

## Backend / data

| From | Relation | To | Note |
|------|----------|----|------|
| Hono Backend API | depends-on | API Validation | Zod (planned) at the edge |
| Hono Backend API | depends-on | Error Handling | Typed app errors → HTTP mapping |
| Hono Backend API | depends-on | Dependency Injection | Compose ports in composition root |
| Database Adapter Package | implements | Port and Adapter Boundary | One port, three adapters |
| libSQL Adapter | contrasts | PostgreSQL Adapter | SQL dialects and features differ |
| MariaDB Adapter | contrasts | PostgreSQL Adapter | Do not hide meaningful differences |
| Multi-DB Notes Example | demonstrates | Database Adapter Package | Same feature, swap driver |

## Knowledge depth (PRIORITY)

| From | Relation | To | Note |
|------|----------|----|------|
| Knowledge Priority Path | sequences | Coupling and Cohesion | P0 before SOLID letters |
| Coupling and Cohesion | precedes | Single Responsibility | Vocabulary before acronyms |
| Dependency Inversion | uses | Dependency Injection | Composition root wiring |
| Transactional Outbox | depends-on | Unit of Work | Same DB transaction |
| Anti-Corruption Layer | complements | Adapter | Foreign model → domain |
| Circuit Breaker | protects | Hono Backend API | Driven adapter edge |
| React Modern Rendering Model | precedes | React State and Rerenders | P0 React path |
| React State and Rerenders | precedes | React Effects and Sync | P1 |
| React Effects and Sync | precedes | React Data Fetching Suspense | P1 |
| React Data Fetching Suspense | precedes | React Concurrent Transitions | P2 |

## Examples → teaching goals

| From | Relation | To | Note |
|------|----------|----|------|
| Auth Session Example | demonstrates | Strategy | Session vs token strategies (planned) |
| Auth Session Example | teaches | Security & observability | Cookies, CSRF, logging redaction |
| Multi-DB Notes Example | demonstrates | Factory | Adapter factory from config |
| Optimistic UI Sync Example | demonstrates | Separation of UI and Domain | Retry/conflict policy outside components |
