# Graph Report - full-stack-architecture-blueprint  (2026-12-07)

## Corpus Check
- 360 files · ~212,501 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 5, .mdc 2, .css 2)

## Summary
- 4379 nodes · 6101 edges · 299 communities (271 shown, 28 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4fb9e0e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SA-10 — Capacity, back-of-envelope, bottlenecks
- Blueprint backend and DB
- Adapter
- react-next-hono-recommendations.md
- SA-01 — What architecture is (and is not)
- Combination Deep Dives
- API Gateway Architecture
- Event Sourcing
- Modular Frontend Architecture
- Web and mobile apps
- Database vendor adapters
- Testing strategy
- CI and Graphify
- Configuration
- Project hub
- Structured logging
- ADR glossary
- Boundary glossary
- Domain glossary
- Driver glossary
- Interview-ready glossary
- Legacy section glossary
- Meaningful difference glossary
- Use case glossary
- TodoStore port
- TodoAdmin port
- TodoWriter port
- KeyValueStore port
- TodoApi port
- Phase 1 vertical slice
- Serverless / Function-Oriented Architecture
- Service-Oriented Architecture (SOA)
- Strangler Fig Migration Pattern
- Backend for Frontend (BFF)
- CQRS (Command Query Responsibility Segregation)
- Domain-Driven Design (DDD)
- Event-Driven Architecture
- Feature-Sliced Design (FSD)
- Plugin / Microkernel Architecture
- Self-Contained Systems (SCS)
- Vertical Slice Architecture
- Monorepo Architecture
- Architecture Rules
- Design patterns
- Bridge pattern
- Builder pattern
- Chain of Responsibility pattern
- Command pattern
- Composite pattern
- week-03/README.md
- Facade pattern
- QA-09 — Mutation / property testing overview
- FE-02 — Hooks & state
- Iterator pattern
- Mediator pattern
- Memento pattern
- Prototype pattern
- Proxy pattern
- Singleton pattern
- State pattern
- Template Method pattern
- Visitor pattern
- COURSE.md
- Marketplace (FA + EN) — React + Hono Monorepo Suggestion
- Package setup — shared `packages/*`
- Hono server setup — `clouds/market-place-server` (Bun or Node.js)
- React app setup — `apps/market-place-app`
- tasks
- package.json
- pnpm-workspace.yaml
- 02 — Postgres with Docker (`infra/`)
- postgres
- market-place-server/package.json
- 03 — Drizzle + Postgres
- 01 — Folder structure + composition root
- compilerOptions
- QA-08 — Load & soak basics
- Software Architect Agent
- QA-03 — Integration tests (DB, HTTP)
- Software Architect — skill pack reference
- Software Architect — example prompts
- SA-02 — Quality attributes / NFRs
- Course implementation plan
- SOLID principles
- FD-02 — Networks & HTTP
- SA-03 — C4 model (context → code)
- createApp
- BE-02 — Hono hello & project layout
- SA-14 — Capstone: C4 + ADR set for this blueprint
- BE-11 — Rate limits, idempotency & timeouts
- DB-04 — SQLite & libSQL (local / edge)
- FD-03 — TypeScript for architects
- FD-06 — Debugging & reproduction discipline
- FD-05 — Git workflows
- BE-09 — API versioning & compatibility
- BE-13 — Observability hooks at the edge
- BE-10 — File uploads, streams & webhooks
- Resume — Software Architect course & agent
- BE-12 — Testing Hono (unit + integration)
- FE-09 — Accessibility & i18n basics
- BE-14 — CTO: Bun adoption risks & lock-in
- Flyweight pattern
- BE-06 — Auth: session cookies vs JWT
- FE-03 — Data fetching (client cache)
- BE-04 — Validation with Zod & typed routes
- DB-02 — PostgreSQL essentials
- BE-08 — Background work: queues / cron
- BE-07 — Composition root & DI
- FE-01 — React mental model (modern)
- DB-01 — Relational model & SQL core
- BE-03 — Routing, groups & middleware pipeline
- DB-09 — Backups, PITR & HA
- FE-08 — Performance (bundle, waterfalls, CWV)
- FE-07 — Feature folders / FSD
- Design patterns
- FE-04 — Next.js App Router fundamentals
- FE-06 — Forms, mutations & optimistic UI
- FE-05 — RSC vs Client Components
- list-listings.handler.ts
- DB-03 — MariaDB / MySQL differences
- FE-10 — Auth UX & BFF role of Next
- DB-05 — Migrations (expand / contract)
- DB-06 — Indexes & reading EXPLAIN
- W1 · S03 — Open-Closed (OCP)
- BE-05 — Error model & HTTP mapping
- FE-11 — CTO: SPA vs Next vs mobile shell
- PL-06 — Deployments & Services
- 3. Working
- DB-07 — Transactions & isolation
- DB-10 — CTO: pick engine per environment
- PL-08 — Terraform fundamentals & state
- PL-04 — Networks, volumes & healthchecks
- PL-05 — Kubernetes mental model
- PL-03 — Docker Compose for local monorepo
- PL-01 — Why containers
- PL-09 — Terraform modules & state workflows
- PL-07 — Ingress, ConfigMaps & Secrets
- PL-02 — Dockerfile best practices (multi-stage)
- PL-10 — GitOps overview
- PL-11 — CTO: Compose vs K8s vs managed PaaS
- CI-02 — Lint, typecheck & tests on PR
- CI-06 — Release strategies (rolling, canary, feature flags)
- CI-03 — Build artifacts & container images
- CI-01 — Pipeline anatomy (trigger → artifact → deploy)
- {Topic title}
- 3. Working
- CI-09 — CTO: DORA metrics & change fail rate
- CI-07 — Monorepo pipelines (Turborepo)
- CI-05 — Preview / ephemeral environments
- CI-04 — Environments & secrets
- SEC-02 — Authn vs authz; session hardening & RLS
- SEC-03 — Secrets management
- OBS-05 — SLIs, SLOs, and error budgets
- SEC-04 — OWASP Top 10 mapped to Hono / Next
- SEC-01 — Threat modeling lite (STRIDE for a feature)
- PD-07 — Incident management roles
- Study tracks
- OBS-02 — Structured logging in Hono
- OBS-03 — RED / USE metrics basics
- QA-04 — Contract tests (web ↔ API)
- COURSE.md
- OBS-04 — Distributed tracing (web → API → DB)
- OBS-01 — Logs / metrics / traces triad
- QA-02 — Unit tests at domain / use-case seams
- QA-01 — Testing pyramid for monorepos
- PD-02 — ADRs that stick
- PD-03 — RFCs & design reviews
- PD-05 — Estimation & uncertainty
- PD-01 — From problem → tech spec
- SS-05 — Conflict & disagreement (tech fights)
- SS-01 — Clear written communication (stakeholders)
- SS-09 — Interviewing engineers (hiring loops)
- SS-08 — Cross-team collaboration (culture in practice)
- SS-10 — Building psychological safety (eng culture)
- SS-03 — Giving & receiving feedback
- SS-04 — Mentoring & pairing
- CTO-03 — Build vs buy vs partner
- 3. Working — scenario & reference plan
- CTO-01 — What a CTO owns (by company stage)
- CTO-02 — Tech strategy, principles & portfolio
- CTO-06 — Vendor & cloud management
- SEC-09 — Privacy basics (PII, retention, access)
- market-place-app/package.json
- CTO-05 — Hiring plan & leveling
- CTO-04 — Org design (teams, platforms, embedding)
- SA-09 — Integration patterns (sync, async, ACL)
- FE-13 — Capacitor mobile overview
- CTO-09 — Board / CEO communication
- FD-04 — Async: promises, concurrency mental model
- CTO-07 — FinOps / cost narratives
- CTO-08 — Risk, compliance & insurance of decisions
- FD-07 — Reading codebases & Graphify queries
- SA-11 — Evolutionary architecture & fitness functions
- FD-10 — Personal learning system (spaced practice)
- FD-01 — How computers run your code (process, memory, I/O)
- FD-08 — Complexity: essential vs accidental
- FD-09 — Documentation as a product (ADRs lite)
- FE-12 — Design systems / `packages/ui`
- SEC-05 — SQL injection & parameterized queries
- SEC-06 — XSS / CSRF in React / Next
- SEC-08 — Multi-tenant data isolation patterns
- SEC-07 — Dependency & supply-chain risk
- SEC-10 — Security reviews in PR / ADR
- SEC-12 — CTO: risk acceptance & compliance narrative
- SEC-11 — Incident: suspected breach checklist
- Course — Senior Engineer → Architect → CTO
- Decorator pattern
- OBS-06 — Alerting that humans can survive
- OBS-07 — On-call & incident command intro
- OBS-10 — CTO: reliability as a product feature
- OBS-08 — Chaos / failure injection lite
- OBS-09 — Performance profiling loop
- Circuit breaker
- Factory Method pattern
- MAP.md
- 04 — Listing vertical slice
- QA-06 — Test data & fixtures
- PD-04 — Breaking work into slices
- QA-05 — E2E Playwright strategy
- QA-07 — Flaky test policy
- QA-10 — CTO: quality gates vs speed
- PD-09 — Stakeholder updates (eng → non-eng)
- PD-10 — CTO: portfolio prioritization
- CTO-10 — Innovation vs exploitation balance
- CTO-11 — Multi-product / multi-region complexity
- PD-06 — Roadmaps vs delivery commitments
- PD-08 — Postmortems (blameless)
- SS-02 — Diagrams that persuade
- SS-06 — Saying no / defer with data
- SS-07 — Facilitating design reviews
- SS-11 — Time management for makers / managers
- SS-12 — Personal brand & teaching (this course!)
- Architecture course — dummy → CTO
- Unit of Work
- week-04/README.md
- Knowledge tracks index (architecture depth)
- week-02/README.md
- data-fetching-suspense.md
- Page template (dummy → CTO)
- Modular Monolith
- Anti-corruption layer (ACL)
- Transactional outbox
- Coupling & cohesion (before SOLID)
- When SOLID hurts (advanced)
- Concurrent UI: transitions & deferred values
- Effects, sync & `useEffectEvent`
- State location & re-renders
- week-01/README.md
- Knowledge priority — basic → advanced
- W# · S## — {Title}
- createListing
- W1 · S02 — Single Responsibility (SRP)
- W1 · S04 — Liskov Substitution (LSP)
- W1 · S05 — Interface Segregation (ISP)
- W1 · S06 — Dependency Inversion (DIP)
- W1 · S07 — Dependency Injection
- W1 · S08 — Repository
- W1 · S09 — Adapter
- W2 · S02 — Vertical slice
- App.tsx
- W4 · S01 — Domain-Driven Design (skim)
- W2 · S04 — Modular monolith
- W2 · S05 — Monorepo
- W3 · S01 — Feature-Sliced Design (FSD)
- W2 · S01 — Layered architecture
- compilerOptions
- compilerOptions
- W3 · S03 — State location & re-renders
- Master roadmap
- W3 · S05 — Data fetching & Suspense
- W3 · S06 — Concurrent transitions
- W4 · S02 — Event-driven
- W4 · S03 — Transactional outbox
- W4 · S04 — CQRS (logical first)
- Infra
- .oxlintrc.json
- contracts/package.json
- W4 · S07 — Architecture rules
- W4 · S08 — Combination guide (sprint close)
- Optimistic UI sync example
- Graphify setup status
- market-place-server — build guide
- Auth Session Example
- 3. Working
- compilerOptions
- React + TypeScript + Vite
- Guided study — page-by-page
- Journey progress
- Start journey
- market-place-app/tsconfig.json
- create-app.ts
- Optional backlog (after Phases 0–9)
- W3 · S02 — React modern lifecycle
- W3 · S04 — Effects & sync
- W4 · S05 — Anti-corruption layer
- scripts
- 3. Working

## God Nodes (most connected - your core abstractions)
1. `Concept registry` - 166 edges
2. `Project blueprint` - 36 edges
3. `Design patterns` - 29 edges
4. `Architecture styles` - 28 edges
5. `Vertical Slice Architecture` - 23 edges
6. `Combination Deep Dives` - 21 edges
7. `.brain — documentation index` - 21 edges
8. `Walkthrough construction manual` - 20 edges
9. `createApp()` - 19 edges
10. `compilerOptions` - 18 edges

## Surprising Connections (you probably didn't know these)
- `6. Wire db into `createApp` (composition root)` --references--> `createApp()`  [INFERRED]
  Docs/clouds/market-place-server/03-drizzle-setup.md → clouds/market-place-server/src/create-app.ts
- `Acceptance` --references--> `createApp()`  [INFERRED]
  Docs/clouds/market-place-server/03-drizzle-setup.md → clouds/market-place-server/src/create-app.ts
- `Exercises` --references--> `createApp()`  [INFERRED]
  Docs/course/02-backend-hono-bun/BE-02-hono-hello.md → clouds/market-place-server/src/create-app.ts
- `DIP vs DI reminder` --references--> `createApp()`  [INFERRED]
  Docs/course/02-backend-hono-bun/BE-07-composition-root-di.md → clouds/market-place-server/src/create-app.ts
- `Exercises` --references--> `createApp()`  [INFERRED]
  Docs/course/02-backend-hono-bun/BE-12-testing-hono.md → clouds/market-place-server/src/create-app.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Architecture styles in this repo** — docs_knowledge_architecture_styles_layered_concept, docs_knowledge_architecture_styles_hexagonal_concept, docs_knowledge_architecture_styles_clean_concept, docs_knowledge_architecture_styles_modular_monolith_concept, docs_knowledge_architecture_styles_microservices_concept [EXTRACTED 1.00]
- **.brain navigation graph** — docs_brain_index_brain_documentation_index, docs_brain_concepts_concept_registry, docs_brain_links_explicit_concept_links, docs_brain_glossary_glossary, docs_brain_query_guide_graphify_query_guide [EXTRACTED 1.00]
- **Cross-layer teaching examples** — docs_examples_vertical_slice_todo_example, docs_examples_auth_session_example, docs_examples_multi_db_notes_example, docs_examples_optimistic_ui_sync_example [EXTRACTED 1.00]
- **Three-engine database adapter family** — docs_walkthrough_07_database_port_and_libsql_readme_libsql_adapter, docs_walkthrough_11_postgres_adapter_readme_postgresql_adapter, docs_walkthrough_12_mariadb_adapter_readme_mariadb_adapter, docs_walkthrough_04_application_layer_readme_todo_repository_port [EXTRACTED 1.00]
- **Walkthrough steps 03-09 Todo vertical slice chain** — docs_walkthrough_03_domain_package_readme_pure_domain, docs_walkthrough_04_application_layer_readme_use_cases_ports, docs_walkthrough_06_hono_api_readme_create_app, docs_walkthrough_07_database_port_and_libsql_readme_libsql_adapter, docs_walkthrough_08_nextjs_web_app_readme_nextjs_edge, docs_walkthrough_09_vertical_slice_wiring_readme_e2e_todo_milestone [EXTRACTED 1.00]
- **Multi-database port and adapters** — docs_tech_space_database_abstraction_database_abstraction, docs_tech_space_database_abstraction_libsql, docs_tech_space_database_abstraction_mariadb, docs_tech_space_database_abstraction_postgresql, docs_knowledge_design_patterns_repository_repository_pattern [EXTRACTED 1.00]
- **React modern vs legacy rendering teaching path** — docs_knowledge_react_rendering_readme_react_rendering_model, docs_knowledge_react_rendering_modern_lifecycle_react_modern_rendering_model, docs_knowledge_react_rendering_legacy_class_lifecycle_legacy_class_lifecycle [EXTRACTED 1.00]
- **SOLID five principles** — docs_knowledge_solid_01_s_single_responsibility_principle, docs_knowledge_solid_02_o_open_closed_principle, docs_knowledge_solid_03_l_liskov_substitution_principle, docs_knowledge_solid_04_i_interface_segregation_principle, docs_knowledge_solid_05_d_dependency_inversion_principle [EXTRACTED 1.00]
- **Core hexagonal packages** — docs_tech_space_project_blueprint_packages_domain, docs_tech_space_project_blueprint_packages_application, docs_walkthrough_05_config_and_contracts_readme_zod_contracts, docs_tech_space_project_blueprint_packages_db, docs_walkthrough_06_hono_api_readme_create_app [INFERRED 0.85]

## Communities (299 total, 28 thin omitted)

### Community 0 - "SA-10 — Capacity, back-of-envelope, bottlenecks"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Back-of-envelope recipe, Bottleneck cheat sheet, Connection pool sketch (+11 more)

### Community 1 - "Blueprint backend and DB"
Cohesion: 0.08
Nodes (23): apps/api Hono, Manual DI createApp(deps), packages/application, packages/db, packages/domain, Todo vertical slice feature, pnpm package manager, Turborepo task graph (+15 more)

### Community 2 - "Adapter"
Cohesion: 0.08
Nodes (29): Adapter, API Validation, Clean Architecture, Database Adapter Package, Dependency Injection, Dependency Inversion, Error Handling, Factory (+21 more)

### Community 3 - "react-next-hono-recommendations.md"
Cohesion: 0.12
Nodes (17): 1. Small MVP, 2. Growing SaaS, 3. Marketplace / booking platform, 4. Large multi-team product, 5. Platform with plugins, automations, and integrations, Async, Cross-Cutting Stack Rules, Data (+9 more)

### Community 4 - "SA-01 — What architecture is (and is not)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Architecture *is*, Architecture *is not* (by itself), Decision checklist (use before coding a “big” change) (+9 more)

### Community 5 - "Combination Deep Dives"
Cohesion: 0.08
Nodes (26): Architecture Combination Guide, BFF + Next.js, Clean + DDD, Clean + Hexagonal, Combination Deep Dives, Compatibility Matrix, CQRS + Event Sourcing, CQRS without Event Sourcing (+18 more)

### Community 6 - "API Gateway Architecture"
Cohesion: 0.07
Nodes (29): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend (services behind gateway), 3. Working — folders and a thin example, 4. Gateway config in monorepo, 4. Rich — seams, failures, tests (+21 more)

### Community 7 - "Event Sourcing"
Cohesion: 0.07
Nodes (30): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend, 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+22 more)

### Community 8 - "Modular Frontend Architecture"
Cohesion: 0.07
Nodes (29): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend, 3. Working — folders and a thin example, 4. Monorepo (optional package-per-module), 4. Rich — seams, failures, tests (+21 more)

### Community 9 - "Web and mobile apps"
Cohesion: 0.67
Nodes (3): Capacitor Mobile App, Next.js Web App, Shared Domain Package

### Community 10 - "Database vendor adapters"
Cohesion: 0.67
Nodes (3): libSQL Adapter, MariaDB Adapter, PostgreSQL Adapter

### Community 31 - "Serverless / Function-Oriented Architecture"
Cohesion: 0.07
Nodes (29): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend (function-oriented deploy, modular code), 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+21 more)

### Community 32 - "Service-Oriented Architecture (SOA)"
Cohesion: 0.07
Nodes (29): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend (one capability service), 3. Working — folders and a thin example, 4. Monorepo (enterprise-style), 4. Rich — seams, failures, tests (+21 more)

### Community 33 - "Strangler Fig Migration Pattern"
Cohesion: 0.07
Nodes (29): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend, 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+21 more)

### Community 34 - "Backend for Frontend (BFF)"
Cohesion: 0.07
Nodes (29): 1. Dummy — 30-second picture, 1. React frontend (SPA calling BFF), 2. Next.js App Router frontend (BFF-in-Next), 2. When to use / when not, 3. Hono backend, 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+21 more)

### Community 35 - "CQRS (Command Query Responsibility Segregation)"
Cohesion: 0.07
Nodes (30): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend, 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+22 more)

### Community 36 - "Domain-Driven Design (DDD)"
Cohesion: 0.07
Nodes (30): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend (tactical DDD inside a module), 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+22 more)

### Community 37 - "Event-Driven Architecture"
Cohesion: 0.07
Nodes (30): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend + worker, 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+22 more)

### Community 38 - "Feature-Sliced Design (FSD)"
Cohesion: 0.07
Nodes (30): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend, 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+22 more)

### Community 39 - "Plugin / Microkernel Architecture"
Cohesion: 0.07
Nodes (29): 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 2. When to use / when not, 3. Hono backend, 3. Working — folders and a thin example, 4. Monorepo, 4. Rich — seams, failures, tests (+21 more)

### Community 40 - "Self-Contained Systems (SCS)"
Cohesion: 0.07
Nodes (28): 1–2. React / Next.js per system, 1. Dummy — 30-second picture, 2. When to use / when not, 3. Hono per system, 3. Working — folders and a thin example, 4. Monorepo of systems, 4. Rich — seams, failures, tests, 5. Professional / CTO (+20 more)

### Community 41 - "Vertical Slice Architecture"
Cohesion: 0.07
Nodes (27): 1. Dummy — 30-second picture, 1. Dummy — 30-second picture, 1. React frontend, 2. Next.js App Router frontend, 3. Hono backend, 4. Monorepo (relevant), 4. Rich — failure & seams (extra), 4. Rich — failure & seams (extra) (+19 more)

### Community 42 - "Monorepo Architecture"
Cohesion: 0.07
Nodes (27): 1–3. React / Next / Hono together, 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working — folders and a thin example, 4. Monorepo tooling example, 4. Rich — seams, failures, tests, 5. Professional / CTO, ADR triggers (+19 more)

### Community 43 - "Architecture Rules"
Cohesion: 0.12
Nodes (17): Allowed exceptions, Architecture Rules, Auth and Security Rules, Backend Rules (Hono), Communication Rules, Data and Persistence Rules, Dependency Rules, Event rules (+9 more)

### Community 44 - "Design patterns"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Abstract Factory pattern, Alternatives, Backend (Hono) — best practice (+12 more)

### Community 45 - "Bridge pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 46 - "Builder pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 47 - "Chain of Responsibility pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 48 - "Command pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 49 - "Composite pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 50 - "week-03/README.md"
Cohesion: 0.17
Nodes (11): Observer pattern, Optimistic UI Sync Example, Week 3 — Frontend + React (guided), Legacy class lifecycle, Client Components, React modern rendering model, Separation of UI and Domain, Server Components (+3 more)

### Community 51 - "Facade pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 52 - "QA-09 — Mutation / property testing overview"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Mutation sketch (+4 more)

### Community 53 - "FE-02 — Hooks & state"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Custom hooks, Exercises, Failure modes (+8 more)

### Community 54 - "Iterator pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 55 - "Mediator pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 56 - "Memento pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 57 - "Prototype pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 58 - "Proxy pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 59 - "Singleton pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 60 - "State pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono), Bad / worst practice (+12 more)

### Community 61 - "Template Method pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 62 - "Visitor pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono), Bad / worst practice (+12 more)

### Community 63 - "COURSE.md"
Cohesion: 0.07
Nodes (40): Concept registry, God node, 00 — Foundations, Study order, 01 — System architecture, Study order, 02 — Backend: Hono / Bun, Study order (+32 more)

### Community 64 - "Marketplace (FA + EN) — React + Hono Monorepo Suggestion"
Cohesion: 0.09
Nodes (23): 10. One-sentence summary, 1. Verdict (what to build), 2. System shape, 3. Monorepo layout (marketplace-shaped), 4.1 Architecture style, 4.2 Suggested `apps/web` shape, 4.3 Multilingual (FA + EN) — treat as a first-class product concern, 4.4 React “fast development” habits (+15 more)

### Community 65 - "Package setup — shared `packages/*`"
Cohesion: 0.10
Nodes (21): 1. Scaffold folder, 2. `packages/contracts/package.json`, 3. Minimal files, 4. Install and link, 5. Depend from app and server, 6. Use it, Acceptance criteria, Agent prompt (+13 more)

### Community 66 - "Hono server setup — `clouds/market-place-server` (Bun or Node.js)"
Cohesion: 0.10
Nodes (20): 1. Clear the placeholder (optional), 2. Create the package, 3A. Node.js path, 3B. Bun path, 4. Reinstall at root, 5. Verify, Acceptance criteria, Agent prompt (+12 more)

### Community 67 - "React app setup — `apps/market-place-app`"
Cohesion: 0.11
Nodes (19): 1. Clear the placeholder (optional), 2. Scaffold with Vite (recommended), 3. Set the package name, 4. Install workspace deps, 5. Run the app, 6. Smoke check against the future API, Acceptance criteria, Agent prompt (+11 more)

### Community 68 - "tasks"
Cohesion: 0.17
Nodes (12): dependsOn, outputs, cache, persistent, tasks, build, dev, lint (+4 more)

### Community 69 - "package.json"
Cohesion: 0.17
Nodes (12): devDependencies, turbo@^2.6.1, name, packageManager, private, scripts, build, dev (+4 more)

### Community 71 - "02 — Postgres with Docker (`infra/`)"
Cohesion: 0.13
Nodes (15): 02 — Postgres with Docker (`infra/`), 1. Prerequisites, 2. Create local env, 3. Start Postgres, 4. Point the Hono server at Postgres, 5. Optional connectivity smoke test, Acceptance, Bad practice (+7 more)

### Community 72 - "postgres"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, test, timeout, container_name (+8 more)

### Community 73 - "market-place-server/package.json"
Cohesion: 0.15
Nodes (15): dependencies, hono@^4.13.20, @marketplace/contracts@workspace:*, devDependencies, @types/bun@^1.4.5, typescript@^7.0.2, @marketplace/contracts, typescript (+7 more)

### Community 74 - "03 — Drizzle + Postgres"
Cohesion: 0.13
Nodes (15): 03 — Drizzle + Postgres, 1. Install deps (from repo root), 2. Add Drizzle config, 3. Create client + schema, 4. Scripts in `package.json`, 5. Generate + migrate, 6. Wire db into `createApp` (composition root), Acceptance (+7 more)

### Community 75 - "01 — Folder structure + composition root"
Cohesion: 0.10
Nodes (20): 01 — Folder structure + composition root, 1. Create folders, 2. List-listings slice (stub), 3. Create-listing slice (stub), 4. Module public API, 5. Composition root, 6. Boot file only, 7. Verify (+12 more)

### Community 76 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, module, moduleResolution, noEmit, skipLibCheck, strict, target, types (+1 more)

### Community 77 - "QA-08 — Load & soak basics"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI placement, Environment rules, Exercises (+11 more)

### Community 78 - "Software Architect Agent"
Cohesion: 0.20
Nodes (9): Anti-patterns, Before you write anything, Companion skills (load when relevant), Doc quality bar, Modes (pick one per request), Response shape for architecture work, Software Architect Agent, Stack defaults (do not silently replace) (+1 more)

### Community 79 - "QA-03 — Integration tests (DB, HTTP)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI placement, Environment, Exercises (+9 more)

### Community 80 - "Software Architect — skill pack reference"
Cohesion: 0.29
Nodes (6): Core architecture, Docs & diagrams, How to invoke, Layer specialists, Optional next installs, Software Architect — skill pack reference

### Community 81 - "Software Architect — example prompts"
Cohesion: 0.33
Nodes (5): Design & docs, Diagrams, Implement, Software Architect — example prompts, Teach (course ladder)

### Community 83 - "SA-02 — Quality attributes / NFRs"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Core attribute set (architect’s short list), Exercises, Failure modes (+9 more)

### Community 84 - "Course implementation plan"
Cohesion: 0.14
Nodes (14): Course implementation plan, Optional backlog (category-map leftovers), Phase 0 — Scaffold (done when this folder exists), Phase 1 — Foundations + System architecture wiring, Phase 2 — Backend (Hono / Bun), Phase 3 — Frontend (React / Next.js), Phase 4 — Data stores, Phase 5 — Platform (Docker → K8s → Terraform) (+6 more)

### Community 85 - "SOLID principles"
Cohesion: 0.19
Nodes (18): Adapter pattern, Repository pattern, Strategy pattern, Single Responsibility Principle (SRP), TodoRepository (SRP teaching port), Open-Closed Principle (OCP), TodoRepository port (OCP), Liskov Substitution Principle (LSP) (+10 more)

### Community 86 - "FD-02 — Networks & HTTP"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, FD-02 — Networks & HTTP (+11 more)

### Community 87 - "SA-03 — C4 model (context → code)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, L1 — Context (this blueprint) (+9 more)

### Community 88 - "createApp"
Cohesion: 0.13
Nodes (19): createApp(), 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-01 — Bun runtime, Entrypoint pattern (runtime-specific) (+11 more)

### Community 89 - "BE-02 — Hono hello & project layout"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-02 — Hono hello & project layout, Exercises, Failure modes (+10 more)

### Community 90 - "SA-14 — Capstone: C4 + ADR set for this blueprint"
Cohesion: 0.10
Nodes (21): 1. Dummy, 2. When to use / when not, 3. Working — deliverables, 4. Rich — worked reference (this repo), 5. Professional / CTO, Deliverable A — C4 Context (L1), Deliverable B — C4 Container (L2), Deliverable C — Component sketch (L3, optional but recommended) (+13 more)

### Community 91 - "BE-11 — Rate limits, idempotency & timeouts"
Cohesion: 0.13
Nodes (15): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-11 — Rate limits, idempotency & timeouts, Exercises, Failure modes (+7 more)

### Community 92 - "DB-04 — SQLite & libSQL (local / edge)"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Adapter sketch, Capability row (libSQL/SQLite), DB-04 — SQLite & libSQL (local / edge) (+11 more)

### Community 93 - "FD-03 — TypeScript for architects"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Architect toolkit (minimum), Contracts package (this monorepo), Exercises (+8 more)

### Community 94 - "FD-06 — Debugging & reproduction discipline"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, FD-06 — Debugging & reproduction discipline (+8 more)

### Community 95 - "FD-05 — Git workflows"
Cohesion: 0.13
Nodes (15): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Bisect (find the break), Commit message bar, Exercises (+7 more)

### Community 96 - "BE-09 — API versioning & compatibility"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-09 — API versioning & compatibility, Breaking change → v2 mount (only if needed), Compatibility checklist (+11 more)

### Community 97 - "BE-13 — Observability hooks at the edge"
Cohesion: 0.13
Nodes (15): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-13 — Observability hooks at the edge, Error path, Exercises (+7 more)

### Community 98 - "BE-10 — File uploads, streams & webhooks"
Cohesion: 0.14
Nodes (14): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-10 — File uploads, streams & webhooks, Exercises, Failure modes (+6 more)

### Community 99 - "Resume — Software Architect course & agent"
Cohesion: 0.18
Nodes (11): 1. Sync code, 2. Open in Cursor, 3. Optional — global skills (once per machine), 4. Graphify (if you use codebase queries), Canonical docs (don’t invent a second plan), Handoff checklist, How to continue in chat, On the other PC — setup (+3 more)

### Community 100 - "BE-12 — Testing Hono (unit + integration)"
Cohesion: 0.14
Nodes (14): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-12 — Testing Hono (unit + integration), Exercises, Failure modes (+6 more)

### Community 101 - "FE-09 — Accessibility & i18n basics"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Checklist (ship bar for FE forms), Color & motion, Exercises (+11 more)

### Community 102 - "BE-14 — CTO: Bun adoption risks & lock-in"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working — decision record sketch, 4. Rich, 5. Professional / CTO, BE-14 — CTO: Bun adoption risks & lock-in, Current facts (this repo), Exercises (+8 more)

### Community 103 - "Flyweight pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 104 - "BE-06 — Auth: session cookies vs JWT"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Authn vs authz, BE-06 — Auth: session cookies vs JWT, Exercises (+10 more)

### Community 105 - "FE-03 — Data fetching (client cache)"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Better — Query + thin API client, Exercises, Failure modes (+8 more)

### Community 106 - "BE-04 — Validation with Zod & typed routes"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-04 — Validation with Zod & typed routes, Contracts package (this monorepo), Domain vs DTO (+8 more)

### Community 107 - "DB-02 — PostgreSQL essentials"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Capability row (Postgres), DB-02 — PostgreSQL essentials, Exercises (+10 more)

### Community 108 - "BE-08 — Background work: queues / cron"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-08 — Background work: queues / cron, Cron, Exercises (+10 more)

### Community 109 - "BE-07 — Composition root & DI"
Cohesion: 0.12
Nodes (17): CreateAppDeps, 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-07 — Composition root & DI, DIP vs DI reminder (+9 more)

### Community 110 - "FE-01 — React mental model (modern)"
Cohesion: 0.13
Nodes (15): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, FE-01 — React mental model (modern) (+7 more)

### Community 111 - "DB-01 — Relational model & SQL core"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 4. Rich, 5. Professional / CTO, DB-01 — Relational model & SQL core, Exercises, Failure modes, Learning outcomes (+4 more)

### Community 112 - "BE-03 — Routing, groups & middleware pipeline"
Cohesion: 0.12
Nodes (17): createListingModule(), 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Add request id (pattern for later code), BE-03 — Routing, groups & middleware pipeline (+9 more)

### Community 113 - "DB-09 — Backups, PITR & HA"
Cohesion: 0.10
Nodes (20): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Backup types (Postgres-shaped), DB-09 — Backups, PITR & HA, Exercises (+12 more)

### Community 114 - "FE-08 — Performance (bundle, waterfalls, CWV)"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Bundle hygiene, Core Web Vitals (architect glossary), Exercises (+10 more)

### Community 115 - "FE-07 — Feature folders / FSD"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, FE-07 — Feature folders / FSD (+9 more)

### Community 117 - "FE-04 — Next.js App Router fundamentals"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, App vs Pages Router, Exercises, Failure modes (+8 more)

### Community 118 - "FE-06 — Forms, mutations & optimistic UI"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, FE-06 — Forms, mutations & optimistic UI (+8 more)

### Community 119 - "FE-05 — RSC vs Client Components"
Cohesion: 0.13
Nodes (15): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, FE-05 — RSC vs Client Components (+7 more)

### Community 120 - "list-listings.handler.ts"
Cohesion: 0.28
Nodes (7): createListingHandler(), createListingRoute, listListingsHandler(), listListings(), ListListingsResult, listListingsRoute, hono

### Community 121 - "DB-03 — MariaDB / MySQL differences"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Capability row (MariaDB), DB-03 — MariaDB / MySQL differences, Exercises (+9 more)

### Community 122 - "FE-10 — Auth UX & BFF role of Next"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Auth UX checklist, Auth UX vs security, Exercises (+11 more)

### Community 123 - "DB-05 — Migrations (expand / contract)"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Bookkeeping table, DB-05 — Migrations (expand / contract), Deploy order (+11 more)

### Community 124 - "DB-06 — Indexes & reading EXPLAIN"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Composite order, DB-06 — Indexes & reading EXPLAIN, Exercises (+10 more)

### Community 125 - "W1 · S03 — Open-Closed (OCP)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S03 — Open-Closed (OCP)

### Community 126 - "BE-05 — Error model & HTTP mapping"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, BE-05 — Error model & HTTP mapping, Domain error (portable), Error taxonomy (teaching default) (+8 more)

### Community 127 - "FE-11 — CTO: SPA vs Next vs mobile shell"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Blueprint default (do not silently replace), C4-ish containers, Cost sketch (order-of-magnitude thinking) (+11 more)

### Community 128 - "PL-06 — Deployments & Services"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Deployment (Hono API sketch), Exercises, External Postgres (+10 more)

### Community 129 - "3. Working"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 4. Rich, 5. Professional / CTO, ADR 0002 decision (recap), DB-08 — Port + adapters (ADR 0002), Failure modes, Hexagonal edges (+3 more)

### Community 130 - "DB-07 — Transactions & isolation"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, DB-07 — Transactions & isolation, Engine notes, Exercises (+11 more)

### Community 131 - "DB-10 — CTO: pick engine per environment"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Alternatives considered, Blueprint defaults (do not silently replace), Config shape (+11 more)

### Community 132 - "PL-08 — Terraform fundamentals & state"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Core commands, Exercises, Failure modes (+10 more)

### Community 133 - "PL-04 — Networks, volumes & healthchecks"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, App health (when API is containerized), Exercises, Failure modes (+9 more)

### Community 134 - "PL-05 — Kubernetes mental model"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, C4 mapping, Compose → K8s dictionary, Control plane vs data plane (+9 more)

### Community 135 - "PL-03 — Docker Compose for local monorepo"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Commands (from repo root), Exercises, Failure modes (+10 more)

### Community 136 - "PL-01 — Why containers"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Containers vs VMs (architect enough), Exercises, Failure modes (+9 more)

### Community 137 - "PL-09 — Terraform modules & state workflows"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, App vs infra boundary, Exercises, Failure modes (+10 more)

### Community 138 - "PL-07 — Ingress, ConfigMaps & Secrets"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Config vs image, ConfigMap, Exercises (+9 more)

### Community 139 - "PL-02 — Dockerfile best practices (multi-stage)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, `.dockerignore` (minimum), Exercises, Failure modes (+9 more)

### Community 140 - "PL-10 — GitOps overview"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI vs GitOps CD, Env promotion, Exercises (+11 more)

### Community 141 - "PL-11 — CTO: Compose vs K8s vs managed PaaS"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Blueprint defaults (do not silently replace), Cost sketch, Decision matrix (marketplace) (+11 more)

### Community 142 - "CI-02 — Lint, typecheck & tests on PR"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Caching (enough for 6.1), CI-02 — Lint, typecheck & tests on PR, Exercises (+10 more)

### Community 143 - "CI-06 — Release strategies (rolling, canary, feature flags)"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Blue / green, Canary, CI-06 — Release strategies (rolling, canary, feature flags) (+11 more)

### Community 144 - "CI-03 — Build artifacts & container images"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI-03 — Build artifacts & container images, Container image (API), Exercises (+10 more)

### Community 145 - "CI-01 — Pipeline anatomy (trigger → artifact → deploy)"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Anatomy, Branch policy (preview), CI-01 — Pipeline anatomy (trigger → artifact → deploy) (+8 more)

### Community 146 - "{Topic title}"
Cohesion: 0.20
Nodes (9): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Related (+1 more)

### Community 147 - "3. Working"
Cohesion: 0.10
Nodes (20): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI-08 — Supply chain security, Dependency audit, Dockerfile / base images (+12 more)

### Community 148 - "CI-09 — CTO: DORA metrics & change fail rate"
Cohesion: 0.09
Nodes (22): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Change fail rate — nail the definition, CI-09 — CTO: DORA metrics & change fail rate, Cost sketch (+14 more)

### Community 149 - "CI-07 — Monorepo pipelines (Turborepo)"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI-07 — Monorepo pipelines (Turborepo), CI shape, Exercises (+11 more)

### Community 150 - "CI-05 — Preview / ephemeral environments"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI-05 — Preview / ephemeral environments, Data rules, Exercises (+10 more)

### Community 151 - "CI-04 — Environments & secrets"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI-04 — Environments & secrets, Config vs secret, Environment matrix (marketplace) (+9 more)

### Community 152 - "SEC-02 — Authn vs authz; session hardening & RLS"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Authn vs authz checklist, Exercises, Fail closed (+11 more)

### Community 153 - "SEC-03 — Secrets management"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Cost sketch, Exercises, Failure modes (+10 more)

### Community 154 - "OBS-05 — SLIs, SLOs, and error budgets"
Cohesion: 0.10
Nodes (20): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Cost / capacity, Definitions, Error budget policy (lightweight) (+12 more)

### Community 155 - "SEC-04 — OWASP Top 10 mapped to Hono / Next"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, Hono-focused defaults (+10 more)

### Community 156 - "SEC-01 — Threat modeling lite (STRIDE for a feature)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 30-minute recipe, 3. Working, 4. Rich, 5. Professional / CTO, Example: `PATCH /v1/listings/:id`, Exercises (+9 more)

### Community 157 - "PD-07 — Incident management roles"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Comms cadence, Drills, Exercises (+11 more)

### Community 158 - "Study tracks"
Cohesion: 0.40
Nodes (5): Study tracks, Track A — Software architect (add after S), Track C — CTO-ready (add after A), Track K — Knowledge-only architecture sprint, Track S — Senior full-stack engineer (6–10 weeks of focused study)

### Community 159 - "OBS-02 — Structured logging in Hono"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Composition-root logger, Cost, Exercises (+10 more)

### Community 160 - "OBS-03 — RED / USE metrics basics"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Cardinality rules, Exercises, Failure modes (+10 more)

### Community 161 - "QA-04 — Contract tests (web ↔ API)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Adapter contracts vs HTTP contracts, Breaking change discipline, Consumer tests (web) (+9 more)

### Community 163 - "OBS-04 — Distributed tracing (web → API → DB)"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Core vocabulary, Exercises, Failure modes (+10 more)

### Community 164 - "OBS-01 — Logs / metrics / traces triad"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Correlation, Cost sketch, Exercises (+8 more)

### Community 165 - "QA-02 — Unit tests at domain / use-case seams"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Coverage guidance, Determinism, Exercises (+8 more)

### Community 166 - "QA-01 — Testing pyramid for monorepos"
Cohesion: 0.13
Nodes (15): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CI shape, Confidence vs cost, Exercises (+7 more)

### Community 167 - "PD-02 — ADRs that stick"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Enforcement, Exercises, Failure modes (+9 more)

### Community 168 - "PD-03 — RFCs & design reviews"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Design review meeting (optional), Exercises, Failure modes (+8 more)

### Community 169 - "PD-05 — Estimation & uncertainty"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Communication, Exercises, Failure modes (+8 more)

### Community 170 - "PD-01 — From problem → tech spec"
Cohesion: 0.13
Nodes (15): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, Learning outcomes (+7 more)

### Community 171 - "SS-05 — Conflict & disagreement (tech fights)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Disagree and commit, Exercises, Facilitator moves (architect as DRI or host) (+9 more)

### Community 172 - "SS-01 — Clear written communication (stakeholders)"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Audience matrix (marketplace), BLUF templates, Channels (+8 more)

### Community 173 - "SS-09 — Interviewing engineers (hiring loops)"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Bias reducers (practical), Cost, Debrief rules (+11 more)

### Community 174 - "SS-08 — Cross-team collaboration (culture in practice)"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Culture notes at the boundary, Exercises, Failure modes (+10 more)

### Community 175 - "SS-10 — Building psychological safety (eng culture)"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Engineering culture notes (this blueprint), Exercises, Failure modes (+10 more)

### Community 176 - "SS-03 — Giving & receiving feedback"
Cohesion: 0.12
Nodes (16): 1:1 cadence, 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Behavior → impact → ask, Exercises (+8 more)

### Community 177 - "SS-04 — Mentoring & pairing"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Failure modes, Learning outcomes (+8 more)

### Community 178 - "CTO-03 — Build vs buy vs partner"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CTO-03 — Build vs buy vs partner, Decision matrix, Exercises (+10 more)

### Community 179 - "3. Working — scenario & reference plan"
Cohesion: 0.07
Nodes (28): 1. Dummy, 2. When to use / when not, 3. Working — scenario & reference plan, 4. Rich — your deliverables, 5. Professional / CTO, 6-month timeline (milestones), Build / buy (locked sketch), CTO-12 — Capstone: 6-month marketplace eng strategy (+20 more)

### Community 180 - "CTO-01 — What a CTO owns (by company stage)"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Anti-patterns, CEO partnership, CTO-01 — What a CTO owns (by company stage) (+8 more)

### Community 181 - "CTO-02 — Tech strategy, principles & portfolio"
Cohesion: 0.12
Nodes (16): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CTO-02 — Tech strategy, principles & portfolio, Engineering principles (example set), Exercises (+8 more)

### Community 182 - "CTO-06 — Vendor & cloud management"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Cloud account shape (year-1), Concentration risk, CTO-06 — Vendor & cloud management (+11 more)

### Community 183 - "SEC-09 — Privacy basics (PII, retention, access)"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — marketplace sketch, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Logging rule (+3 more)

### Community 184 - "market-place-app/package.json"
Cohesion: 0.13
Nodes (19): devDependencies, oxlint@^1.94.0, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@~7.0.2, vite@^8.4.0, @vitejs/plugin-react@^6.3.0 (+11 more)

### Community 185 - "CTO-05 — Hiring plan & leveling"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Cost / planning, CTO-05 — Hiring plan & leveling, Exercises (+10 more)

### Community 186 - "CTO-04 — Org design (teams, platforms, embedding)"
Cohesion: 0.12
Nodes (17): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Conway ↔ monorepo, CTO-04 — Org design (teams, platforms, embedding), Embedding vs centralizing (+9 more)

### Community 187 - "SA-09 — Integration patterns (sync, async, ACL)"
Cohesion: 0.14
Nodes (14): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, ACL sketch, Async checklist, Exercises (+6 more)

### Community 188 - "FE-13 — Capacitor mobile overview"
Cohesion: 0.15
Nodes (13): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Architecture rules, Auth note, Exercises (+5 more)

### Community 189 - "CTO-09 — Board / CEO communication"
Cohesion: 0.11
Nodes (19): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Cadence, CTO-09 — Board / CEO communication, Decision request pattern (+11 more)

### Community 190 - "FD-04 — Async: promises, concurrency mental model"
Cohesion: 0.15
Nodes (13): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Concurrency vs parallelism, Exercises, FD-04 — Async: promises, concurrency mental model (+5 more)

### Community 191 - "CTO-07 — FinOps / cost narratives"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Cadence, Cost of delay, Cost stack (marketplace) (+10 more)

### Community 192 - "CTO-08 — Risk, compliance & insurance of decisions"
Cohesion: 0.11
Nodes (18): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, ADRs as insurance, Compliance lite (not legal advice), CTO-08 — Risk, compliance & insurance of decisions (+10 more)

### Community 193 - "FD-07 — Reading codebases & Graphify queries"
Cohesion: 0.15
Nodes (13): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Commands, Entry ritual, Exercises (+5 more)

### Community 194 - "SA-11 — Evolutionary architecture & fitness functions"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working — blueprint fitness set, 4. Rich, 5. Professional / CTO, Evolutionary loop, Exercises, Failure modes (+4 more)

### Community 195 - "FD-10 — Personal learning system (spaced practice)"
Cohesion: 0.15
Nodes (13): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Anti-binge rules, Exercises, FD-10 — Personal learning system (spaced practice) (+5 more)

### Community 196 - "FD-01 — How computers run your code (process, memory, I/O)"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, FD-01 — How computers run your code (process, memory, I/O), Learning outcomes (+4 more)

### Community 197 - "FD-08 — Complexity: essential vs accidental"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, FD-08 — Complexity: essential vs accidental, Learning outcomes (+4 more)

### Community 198 - "FD-09 — Documentation as a product (ADRs lite)"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, ADR lite (minimum), Artifact cheat sheet, Exercises (+4 more)

### Community 199 - "FE-12 — Design systems / `packages/ui`"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, FE-12 — Design systems / `packages/ui`, Learning outcomes (+4 more)

### Community 200 - "SEC-05 — SQL injection & parameterized queries"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Adapter rule, Dynamic sort (safe pattern), Exercises (+4 more)

### Community 201 - "SEC-06 — XSS / CSRF in React / Next"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, CSRF checklist (cookie session), Exercises, Learning outcomes (+4 more)

### Community 202 - "SEC-08 — Multi-tenant data isolation patterns"
Cohesion: 0.17
Nodes (12): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, App-layer rule (always), Exercises, Learning outcomes (+4 more)

### Community 203 - "SEC-07 — Dependency & supply-chain risk"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — blueprint defaults, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Related (+2 more)

### Community 204 - "SEC-10 — Security reviews in PR / ADR"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — PR checklist (blueprint), 4. Rich, 5. Professional / CTO, ADR security stub, Exercises, Learning outcomes (+3 more)

### Community 205 - "SEC-12 — CTO: risk acceptance & compliance narrative"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — template, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Narrative for board (one paragraph) (+3 more)

### Community 206 - "SEC-11 — Incident: suspected breach checklist"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — first hour, 4. Rich, 5. Professional / CTO, Do not, Exercises, Learning outcomes (+2 more)

### Community 207 - "Course — Senior Engineer → Architect → CTO"
Cohesion: 0.50
Nodes (4): Categories, Course — Senior Engineer → Architect → CTO, How we implement (steps), Status legend

### Community 208 - "Decorator pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 209 - "OBS-06 — Alerting that humans can survive"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Alert design, Exercises, Learning outcomes (+3 more)

### Community 210 - "OBS-07 — On-call & incident command intro"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, OBS-07 — On-call & incident command intro (+3 more)

### Community 211 - "OBS-10 — CTO: reliability as a product feature"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — productize reliability, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Narrative (+3 more)

### Community 212 - "OBS-08 — Chaos / failure injection lite"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — year-1 menu, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, OBS-08 — Chaos / failure injection lite (+2 more)

### Community 213 - "OBS-09 — Performance profiling loop"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — layer map, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, OBS-09 — Performance profiling loop (+2 more)

### Community 214 - "Circuit breaker"
Cohesion: 0.14
Nodes (14): 1. Dummy — one diagram + one sentence, 2. When / when not · Good · Bad, 3. Working — Hono shape, 4. Rich — edge cases · testing, 5. CTO — overuse · placement, Bad, Circuit breaker, Good (+6 more)

### Community 215 - "Factory Method pattern"
Cohesion: 0.10
Nodes (20): 1. Dummy — Mermaid diagram + one sentence why, 2. When / when not · Good · Bad, 3. Working — Hono worst/best + React worst/best TypeScript examples, 4. Rich — edge cases · testing seams, 5. CTO — overuse signals · monorepo placement, Alternatives, Backend (Hono) — best practice, Backend (Hono) — worst practice (+12 more)

### Community 216 - "MAP.md"
Cohesion: 0.21
Nodes (13): Glossary, .brain — documentation index, Explicit concept links, Graphify query guide, Clouds docs, Examples, Knowledge, Docs (+5 more)

### Community 217 - "04 — Listing vertical slice"
Cohesion: 0.18
Nodes (11): 04 — Listing vertical slice, Acceptance, After this, Bad practice, Do this (outline), Example curl, Goal, Good practice (+3 more)

### Community 218 - "QA-06 — Test data & fixtures"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, QA-06 — Test data & fixtures (+3 more)

### Community 219 - "PD-04 — Breaking work into slices"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, PD-04 — Breaking work into slices (+3 more)

### Community 220 - "QA-05 — E2E Playwright strategy"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — marketplace smoke, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, QA-05 — E2E Playwright strategy (+2 more)

### Community 221 - "QA-07 — Flaky test policy"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — policy sketch, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, QA-07 — Flaky test policy (+2 more)

### Community 222 - "QA-10 — CTO: quality gates vs speed"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — year-1 gate set, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Narrative (+2 more)

### Community 223 - "PD-09 — Stakeholder updates (eng → non-eng)"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — template, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, PD-09 — Stakeholder updates (eng → non-eng) (+3 more)

### Community 224 - "PD-10 — CTO: portfolio prioritization"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — year-1 sketch, 4. Rich, 5. Professional / CTO, Exercises, Kill criteria, Learning outcomes (+3 more)

### Community 225 - "CTO-10 — Innovation vs exploitation balance"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — year-1 split sketch, 4. Rich, 5. Professional / CTO, CTO-10 — Innovation vs exploitation balance, Exercises, Kill criteria required for explore (+3 more)

### Community 226 - "CTO-11 — Multi-product / multi-region complexity"
Cohesion: 0.18
Nodes (11): 1. Dummy, 2. When to use / when not, 3. Working — decision order, 4. Rich, 5. Professional / CTO, Complexity tax, CTO-11 — Multi-product / multi-region complexity, Exercises (+3 more)

### Community 227 - "PD-06 — Roadmaps vs delivery commitments"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, PD-06 — Roadmaps vs delivery commitments (+2 more)

### Community 228 - "PD-08 — Postmortems (blameless)"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — template, 4. Rich, 5. Professional / CTO, Blameless language, Exercises, Learning outcomes (+2 more)

### Community 229 - "SS-02 — Diagrams that persuade"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Related (+2 more)

### Community 230 - "SS-06 — Saying no / defer with data"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — script, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Related (+2 more)

### Community 231 - "SS-07 — Facilitating design reviews"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — agenda (45 min), 4. Rich, 5. Professional / CTO, Exercises, Facilitator moves, Learning outcomes (+2 more)

### Community 232 - "SS-11 — Time management for makers / managers"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — tactics, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Related (+2 more)

### Community 233 - "SS-12 — Personal brand & teaching (this course!)"
Cohesion: 0.20
Nodes (10): 1. Dummy, 2. When to use / when not, 3. Working — this repo as brand, 4. Rich, 5. Professional / CTO, Exercises, Learning outcomes, Related (+2 more)

### Community 234 - "Architecture course — dummy → CTO"
Cohesion: 0.20
Nodes (10): Architecture course — dummy → CTO, Capstone exercises, How to study each page, Track A — Foundations (start here), Track B — Core architecture styles, Track C — Domain & communication, Track D — Frontend organization, Track E — Edges, scale, migration (+2 more)

### Community 235 - "Unit of Work"
Cohesion: 0.14
Nodes (14): 1. Dummy — one diagram + one sentence, 2. When / when not · Good · Bad, 3. Working — Hono / React, 4. Rich — edge cases · testing, 5. CTO — overuse · placement, Bad, Good, Related (+6 more)

### Community 236 - "week-04/README.md"
Cohesion: 0.35
Nodes (3): Week 4 — Domain + edges (guided), Knowledge study progress, Post-sprint paths (pick one)

### Community 237 - "Knowledge tracks index (architecture depth)"
Cohesion: 0.33
Nodes (6): Gaps filled by this category (not only knowledge), How to use, Knowledge tracks index (architecture depth), Map: course SA-* ↔ knowledge COURSE, Recommended study sprint (1–2 weeks), Related

### Community 239 - "data-fetching-suspense.md"
Cohesion: 0.20
Nodes (10): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working — blueprint habits, 4. Rich — waterfalls & failures, 5. Professional / CTO, Data fetching, Suspense & RSC, Problem it solves, Related (+2 more)

### Community 240 - "Page template (dummy → CTO)"
Cohesion: 0.40
Nodes (4): Architecture style pages, Depth ladder, Design pattern / SOLID pages, Page template (dummy → CTO)

### Community 242 - "Anti-corruption layer (ACL)"
Cohesion: 0.17
Nodes (12): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working — monorepo placement, 4. Rich — ACL vs Adapter vs Facade, 5. Professional / CTO, Anti-corruption layer (ACL), Frontend, backend, or both?, One-line definition (+4 more)

### Community 243 - "Transactional outbox"
Cohesion: 0.17
Nodes (12): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working — folders, 4. Rich — seams & failures, 5. Professional / CTO, Frontend, backend, or both?, One-line definition, Problem it solves (+4 more)

### Community 244 - "Coupling & cohesion (before SOLID)"
Cohesion: 0.18
Nodes (11): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working — this monorepo, 4. Rich — kinds of coupling, 5. Professional / CTO, Coupling & cohesion (before SOLID), One-line definition, Problem it solves (+3 more)

### Community 245 - "When SOLID hurts (advanced)"
Cohesion: 0.18
Nodes (11): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working — smells of over-SOLID, 4. Rich — trade-off table, 5. Professional / CTO, One-line definition, Problem it solves, Related (+3 more)

### Community 246 - "Concurrent UI: transitions & deferred values"
Cohesion: 0.20
Nodes (10): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working, 4. Rich — pitfalls, 5. Professional / CTO, Concurrent UI: transitions & deferred values, Problem it solves, Related (+2 more)

### Community 247 - "Effects, sync & `useEffectEvent`"
Cohesion: 0.20
Nodes (10): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working, 4. Rich — races & Effect Events, 5. Professional / CTO, Effects, sync & `useEffectEvent`, Problem it solves, Related (+2 more)

### Community 248 - "State location & re-renders"
Cohesion: 0.20
Nodes (10): 1. Dummy — 30-second picture, 2. When to use / when not, 3. Working — monorepo habits, 4. Rich — re-render control, 5. Professional / CTO, Problem it solves, Related, State location & re-renders (+2 more)

### Community 250 - "Knowledge priority — basic → advanced"
Cohesion: 0.25
Nodes (8): 1. SOLID — priority, 2. Architecture styles — priority, 3. Design patterns — priority, 4. React rendering — priority, Cross-cutting recommended sprint (3–4 weeks), Done when, How to use, Knowledge priority — basic → advanced

### Community 251 - "W# · S## — {Title}"
Cohesion: 0.22
Nodes (8): 1. Read, 2. Recap (closed book), 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W# · S## — {Title}

### Community 252 - "createListing"
Cohesion: 0.14
Nodes (13): createListing(), CreateListingInput, Exercises, Exercises, 1. Read, 2. Recap (closed book), 3. Exercise, 4. CTO question (+5 more)

### Community 253 - "W1 · S02 — Single Responsibility (SRP)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S02 — Single Responsibility (SRP)

### Community 254 - "W1 · S04 — Liskov Substitution (LSP)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S04 — Liskov Substitution (LSP)

### Community 255 - "W1 · S05 — Interface Segregation (ISP)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S05 — Interface Segregation (ISP)

### Community 256 - "W1 · S06 — Dependency Inversion (DIP)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S06 — Dependency Inversion (DIP)

### Community 257 - "W1 · S07 — Dependency Injection"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S07 — Dependency Injection

### Community 258 - "W1 · S08 — Repository"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S08 — Repository

### Community 259 - "W1 · S09 — Adapter"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W1 · S09 — Adapter

### Community 260 - "W2 · S02 — Vertical slice"
Cohesion: 0.12
Nodes (16): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W2 · S02 — Vertical slice (+8 more)

### Community 261 - "App.tsx"
Cohesion: 0.16
Nodes (8): dependencies, @marketplace/contracts@workspace:*, react@^19.3.1, react-dom@^19.3.1, @marketplace/contracts, App(), react, react-dom

### Community 262 - "W4 · S01 — Domain-Driven Design (skim)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W4 · S01 — Domain-Driven Design (skim)

### Community 263 - "W2 · S04 — Modular monolith"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W2 · S04 — Modular monolith

### Community 264 - "W2 · S05 — Monorepo"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W2 · S05 — Monorepo

### Community 265 - "W3 · S01 — Feature-Sliced Design (FSD)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W3 · S01 — Feature-Sliced Design (FSD)

### Community 266 - "W2 · S01 — Layered architecture"
Cohesion: 0.29
Nodes (7): 1. Read, 2. Recap, 4. CTO question, 5. Done when, Goal, Next, W2 · S01 — Layered architecture

### Community 267 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 268 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 269 - "W3 · S03 — State location & re-renders"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W3 · S03 — State location & re-renders

### Community 270 - "Master roadmap"
Cohesion: 0.22
Nodes (9): B1 · Career course (`Docs/course`), B2 · Base knowledge (`Docs/knowledge`), Lane A — Build (Marketplace path), Lane B — Study, Lane C — Product & decisions, Master roadmap, Mermaid — big picture, Spine (recommended order for *this* repo) (+1 more)

### Community 271 - "W3 · S05 — Data fetching & Suspense"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W3 · S05 — Data fetching & Suspense

### Community 272 - "W3 · S06 — Concurrent transitions"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W3 · S06 — Concurrent transitions

### Community 273 - "W4 · S02 — Event-driven"
Cohesion: 0.12
Nodes (16): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W4 · S02 — Event-driven (+8 more)

### Community 274 - "W4 · S03 — Transactional outbox"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W4 · S03 — Transactional outbox

### Community 275 - "W4 · S04 — CQRS (logical first)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W4 · S04 — CQRS (logical first)

### Community 276 - "Infra"
Cohesion: 0.67
Nodes (3): Infra, Postgres quick start, Why here

### Community 277 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 278 - "contracts/package.json"
Cohesion: 0.16
Nodes (13): dependencies, zod@^3.24.0, devDependencies, typescript@^5.7.0, exports, typescript, name, private (+5 more)

### Community 279 - "W4 · S07 — Architecture rules"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W4 · S07 — Architecture rules

### Community 280 - "W4 · S08 — Combination guide (sprint close)"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W4 · S08 — Combination guide (sprint close)

### Community 281 - "Optimistic UI sync example"
Cohesion: 0.47
Nodes (5): Legacy Class Lifecycle, Observer, Optimistic UI Sync Example, React Modern Rendering Model, Separation of UI and Domain

### Community 282 - "Graphify setup status"
Cohesion: 0.33
Nodes (6): Commands (from repo root), Graphify setup status, Optional: git hooks, Optional: hosted Graphify MCP, Outputs, What is configured

### Community 283 - "market-place-server — build guide"
Cohesion: 0.33
Nodes (6): How to use, Map to code, market-place-server — build guide, Path, Status legend, Why Postgres lives in `infra/`, not under `clouds/`

### Community 284 - "Auth Session Example"
Cohesion: 0.50
Nodes (4): Auth Session Example, Open-Closed, Security & observability, Strategy

### Community 285 - "3. Working"
Cohesion: 0.22
Nodes (9): 3. Working, Capability flags, Composition root, Contract tests, Factory, Package boundaries, Port, Transactions + ports (+1 more)

### Community 286 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, noEmit, skipLibCheck, strict, target, include

### Community 287 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 288 - "Guided study — page-by-page"
Cohesion: 0.50
Nodes (4): Guided study — page-by-page, Ritual (every session ~15–25 min), Session file shape, Weeks

### Community 289 - "Journey progress"
Cohesion: 0.50
Nodes (4): Active focus, Journey progress, Marketplace walkthrough, Spine

### Community 290 - "Start journey"
Cohesion: 0.50
Nodes (4): Four lanes (do not mix casually), How to use this folder, Recommended path (after knowledge sprint), Start journey

### Community 292 - "create-app.ts"
Cohesion: 0.29
Nodes (4): app, port, HealthResponse, healthResponseSchema

### Community 293 - "Optional backlog (after Phases 0–9)"
Cohesion: 0.67
Nodes (3): Master status, Optional backlog (after Phases 0–9), Waves

### Community 294 - "W3 · S02 — React modern lifecycle"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W3 · S02 — React modern lifecycle

### Community 295 - "W3 · S04 — Effects & sync"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W3 · S04 — Effects & sync

### Community 296 - "W4 · S05 — Anti-corruption layer"
Cohesion: 0.25
Nodes (8): 1. Read, 2. Recap, 3. Exercise, 4. CTO question, 5. Done when, Goal, Next, W4 · S05 — Anti-corruption layer

### Community 297 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, typecheck

### Community 298 - "3. Working"
Cohesion: 0.33
Nodes (6): 3. Working, CRUD (parameterized), Joins (read model), Keys, Where SQL lives in this monorepo, Worst vs best

## Knowledge Gaps
- **63 isolated node(s):** `apps/api Hono`, `Manual DI createApp(deps)`, `packages/application`, `packages/db`, `packages/domain` (+58 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 3237 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Concept registry` connect `COURSE.md` to `COURSE.md`, `week-04/README.md`, `week-03/README.md`, `Design patterns`, `MAP.md`?**
  _High betweenness centrality (0.439) - this node is a cross-community bridge._
- **What connects `apps/api Hono`, `Manual DI createApp(deps)`, `packages/application` to the rest of the system?**
  _63 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `SA-10 — Capacity, back-of-envelope, bottlenecks` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `Design patterns` connect `Design patterns` to `COURSE.md`, `Flyweight pattern`, `Page template (dummy → CTO)`, `Mediator pattern`, `MAP.md`, `Singleton pattern`, `COURSE.md`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Blueprint backend and DB` be split into smaller, more focused modules?**
  _Cohesion score 0.07671957671957672 - nodes in this community are weakly interconnected._
- **Why does `01 — Folder structure + composition root` connect `01 — Folder structure + composition root` to `MAP.md`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Adapter` be split into smaller, more focused modules?**
  _Cohesion score 0.08108108108108109 - nodes in this community are weakly interconnected._