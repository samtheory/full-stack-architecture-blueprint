# Glossary

Shared vocabulary. Prefer these terms in docs and future code.

| Term | Meaning in this repo |
|------|----------------------|
| **Port** | Interface owned by the domain/application layer that outer code implements |
| **Adapter** | Concrete implementation of a port (HTTP, DB vendor, UI framework) |
| **Composition root** | Single place that wires dependencies (often `main` / app bootstrap) |
| **Use case / application service** | Orchestrates domain logic for one user intention |
| **Domain** | Business rules and entities; no Hono, React, or SQL drivers |
| **Vertical slice** | One feature cut through UI → API → persistence, kept small and runnable |
| **Boundary** | Explicit edge where frameworks stop and domain starts |
| **Driver** | Configured database engine selector (`libsql` / `mariadb` / `postgres`) |
| **Meaningful difference** | Vendor behavior we must not paper over (transactions, JSON, upsert, types) |
| **Interview-ready** | Explains trade-offs and alternatives, not only a happy-path demo |
| **Legacy section** | Clearly marked comparison material (e.g. React class lifecycles) |
| **God node** | Highly connected concept in the Graphify graph; start queries there |
| **ADR** | Architecture Decision Record — short decision + context + consequences |
| **FSD** | Feature-Sliced Design — frontend layers with downward-only imports |
| **Feature folder** | UI module owned by one user scenario with a public `index` API |
| **CWV** | Core Web Vitals (LCP, INP, CLS) — primary web UX performance metrics |
| **Waterfall** | Sequential awaits that delay paint (RSC or client fetch chains) |
| **a11y** | Accessibility — usable with keyboard, AT, and sensory constraints |
| **i18n** | Internationalization — locales, catalogs, `lang`, RTL-aware layout |
| **BFF** | Backend for Frontend — client-shaped façade; must not own domain invariants |
| **Auth UX** | Login/logout/redirect/error experience — not the security boundary |
| **Delivery shell** | Vite SPA, Next.js, or Capacitor host around shared React/contracts |
| **ACL (anti-corruption layer)** | Adapter that translates a foreign model into our ubiquitous language |
| **Fitness function** | Automated check that a claimed architectural characteristic still holds |
| **Design system** | Shared tokens + UI primitives (here: `packages/ui`) across clients |
| **PII** | Personally identifiable information — minimize, purpose-limit, redact from logs |
| **Risk acceptance** | Named residual risk with owner, controls, and review date |
| **Tenant isolation** | Guarantees one tenant cannot read/write another’s private data |
| **Coupling** | How much a module depends on others (prefer low) |
| **Cohesion** | How strongly a module’s parts belong together (prefer high) |
| **Transactional outbox** | Same-TX business write + durable message row; relay publishes later |
| **Anti-corruption layer** | Maps a foreign model into our ubiquitous language |
| **Unit of Work** | Commit/rollback boundary across multiple repository ops |
| **Circuit breaker** | Fail-fast shield when a dependency is unhealthy |
| **Capability flag** | Documented per-driver persistence feature (`returning`, `json`, `upsert`, `boolean`) |
| **Dialect** | Vendor-specific SQL — lives in adapters, not use cases |
| **Parameterized query** | Bound placeholders (`$1` / `?`) — never string-built user input |
| **libSQL** | SQLite-compatible client/engine used as the local-first adapter driver |
| **Expand/contract** | Additive schema change, then later removal — keeps old+new apps compatible |
| **EXPLAIN** | Database plan output showing how a query will (or did) run |
| **Composite index** | Multi-column index; leftmost equality columns first for typical filters |
| **Transaction** | All-or-nothing unit of work (`BEGIN` / `COMMIT` / `ROLLBACK`) |
| **Isolation level** | How much concurrent txs can see of each other’s uncommitted/committed work |
| **Unit of work** | Application boundary that commits/rolls back multiple repository ops together |
| **Contract test** | Same behavioral suite run against every persistence adapter |
| **RPO** | Recovery Point Objective — how much data loss is acceptable |
| **RTO** | Recovery Time Objective — how long until service is usable again |
| **PITR** | Point-in-time recovery — restore to a timestamp via base backup + WAL/binlog |
| **System of record (SoR)** | Authoritative production database for marketplace writes |
| **Image** | Immutable packaged filesystem + metadata used to start containers |
| **Container** | Running (or stopped) instance of an image |
| **Dockerfile** | Recipe that builds an image (prefer multi-stage for apps) |
| **Compose** | Declarative multi-container local/dev topology (`docker compose`) |
| **Pod** | Smallest Kubernetes deployable unit (usually one main container) |
| **Deployment** | Controller that keeps N replica Pods at a desired image/spec |
| **Service** | Stable DNS/VIP that load-balances to matching Ready Pods |
| **Readiness probe** | Check that must pass before a Pod receives Service traffic |
| **Ingress** | Kubernetes HTTP(S) edge routing to Services (host/path + TLS) |
| **ConfigMap** | Non-secret configuration mounted or injected into Pods |
| **Secret** (K8s) | Sensitive values for Pods — prefer external store as source of truth |
| **Terraform state** | Mapping of declared resources to real cloud object IDs |
| **GitOps** | Desired runtime state in Git; a cluster agent reconciles continuously |
| **PaaS** | Managed application platform (build/run/scale) with less cluster ops |
| **Reconcile** | Controller loop that drives actual state toward desired state |
| **CI** | Continuous integration — verify every change (lint/type/test) |
| **CD** | Continuous delivery/deployment — ship a proven artifact to an environment |
| **Artifact** | Immutable build output (image digest, bundle) promoted across envs |
| **Required check** | Branch-protection status that must be green before merge |
| **Environment** (CI/CD) | Named deploy target with its own secrets, URLs, and approval rules |
| **Preview env** | Short-lived PR environment torn down on close/merge |
| **Canary** | Gradual traffic shift to a new artifact with abort metrics |
| **Feature flag** | Runtime switch decoupling deploy from user-visible release |
| **Task graph** | Declared task dependencies Turbo uses to order/cache work |
| **Remote cache** | Shared Turbo cache across CI agents / developers |
| **SBOM** | Software Bill of Materials — inventory of what’s in an artifact |
| **Provenance** | Attestation of how/where an artifact was built |
| **DORA metrics** | Four delivery measures: deploy frequency, lead time, change fail rate, time to restore |
| **Change fail rate** | Share of production changes that need rollback, hotfix, kill-switch, or Sev incident |
| **Lead time for changes** | Elapsed time from commit/merge until that change is live in production |
| **MTTR** | Mean (or median) time to restore service after a bad change or incident |
| **STRIDE** | Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation — threat categories |
| **Authn** | Authentication — proving who the caller is |
| **Authz** | Authorization — deciding what that principal may do |
| **IDOR** | Insecure Direct Object Reference — accessing another user’s object by guessing an id |
| **RLS** | Row-Level Security — database policies that filter/constrain rows per claim/role |
| **OWASP Top 10** | Industry priority list of common application security risks |
| **requestId** | Correlation id for one HTTP request across logs and error JSON |
| **RED** | Rate, Errors, Duration — golden signals for request-driven services |
| **USE** | Utilization, Saturation, Errors — golden signals for resources |
| **Trace / Span** | End-to-end request timeline / one timed operation inside it |
| **SLI** | Service Level Indicator — quantitative measure of user-visible service |
| **SLO** | Service Level Objective — target value for an SLI over a window |
| **Error budget** | Allowed unreliability (`1 − SLO`) used to pace feature vs reliability work |
| **Testing pyramid** | Many fast unit tests, fewer integration/contract, rare E2E/load |
| **Contract test** | Check that producer and consumer agree on a shared wire/schema shape |
| **Load test** | Apply expected peak traffic and verify SLO-related thresholds |
| **Soak test** | Hold moderate load over a long period to find leaks and creep |
| **Tech spec** | Written plan from problem → design → acceptance for a feature |
| **RFC** | Request for Comments — proposal circulated for review before build |
| **Incident Commander** | Role that owns incident tempo, priorities, and decision clarity |
| **Estimation range** | Forecast of effort/duration with explicit uncertainty — not a single fake number |
| **BLUF** | Bottom Line Up Front — lead with status, risk, or ask before detail |
| **Disagree and commit** | Voice dissent, then execute the decided option until new evidence appears |
| **Driver / navigator** | Pairing roles: one types, one guides intent and review |
| **Hiring scorecard** | Pre-agreed must-haves / signals used to evaluate every candidate consistently |
| **Psychological safety** | Belief that interpersonal risk (questions, mistakes, dissent) won’t be punished |
| **RACI** | Responsible, Accountable, Consulted, Informed — clarifies decision ownership |
| **Tech strategy** | Choices and non-goals for how technology creates business outcomes |
| **Bet portfolio** | Mix of exploit / explore / enable / obligatory initiatives with kill criteria |
| **TCO** | Total cost of ownership — fees, integration, ops, and switching over time |
| **Build vs buy** | Decision to create, rent, or partner for a capability based on differentiation and risk |
| **Stream-aligned team** | Team owning a user/business journey end-to-end with minimal handoffs |
| **Platform team** | Team that reduces cognitive load via golden paths (CI, observability, paved road) |
| **Conway’s law** | Org communication structure shapes system design — and vice versa |
| **Leveling** | Rubric of impact/scope used for hiring, pay, and promotion — not years alone |
| **FinOps** | Practice of making cloud/eng spend visible, owned, and optimized on purpose |
| **Risk register** | Living list of risks with owner, treatment, controls, and revisit date |
| **Residual risk** | Risk left after mitigation/transfer — must be explicitly accepted when material |
| **Cost of delay** | Business/reliability loss from waiting — weighed against invoice “savings” |

## Naming conventions (planned TypeScript)

| Kind | Convention | Example |
|------|------------|---------|
| Packages | `@fsab/<name>` (TBD exact scope name) | `@fsab/domain` |
| Ports | `SomethingPort` or `ISomething` — pick one in ADR | `NotesRepository` |
| Adapters | `<Vendor><Port>Adapter` | `PostgresNotesAdapter` |
| Use cases | verb + noun | `createNote`, `listNotes` |
| Env vars | `SCREAMING_SNAKE` | `DATABASE_DRIVER` |

Final package scope name is an open decision — see `tech-space/decisions/`.
