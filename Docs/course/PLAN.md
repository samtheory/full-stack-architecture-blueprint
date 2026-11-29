# Course implementation plan

**Goal:** fill `Docs/course/` lesson-by-lesson without boiling the ocean.  
**Now:** Phases 0–9 ✅ · optional backlog B1–B8 ✅ — see [`BACKLOG.md`](BACKLOG.md).

## Principles

1. **Plans before prose** — topic IDs stay stable; status moves `planned` → `complete`.
2. **Link > duplicate** — architecture styles/patterns stay in `Docs/knowledge/`.
3. **One wave per session** — finish a phase checklist before opening the next.
4. **Stack-first examples** — Hono/Bun, React/Next, Postgres/MariaDB/SQLite, Docker/K8s/Terraform, GHA.

---

## Phase 0 — Scaffold (done when this folder exists)

- [x] `Docs/course/` hub + categories
- [x] Topic maps per category
- [x] `TRACKS.md` study paths
- [x] Wire `.brain` + `Docs/README`

---

## Phase 1 — Foundations + System architecture wiring

**Outcome:** learner can navigate architecture knowledge + has typed foundations stubs.

| Wave | Work | Status |
|------|------|--------|
| 1.1 | Implement `00-foundations` lessons: TypeScript, HTTP/REST/JSON, Git, debugging | **done** — [FD-02](00-foundations/FD-02-http.md), [FD-03](00-foundations/FD-03-typescript.md), [FD-05](00-foundations/FD-05-git.md), [FD-06](00-foundations/FD-06-debugging.md) |
| 1.2 | `01-system-architecture`: SA-01/02/03/10 + knowledge tracks index | **done** — [SA-01](01-system-architecture/SA-01-what-architecture-is.md), [SA-02](01-system-architecture/SA-02-nfrs.md), [SA-03](01-system-architecture/SA-03-c4.md), [SA-10](01-system-architecture/SA-10-capacity.md), [knowledge-tracks](01-system-architecture/knowledge-tracks.md) |
| 1.3 | Capstone: C4 + ADR set for this blueprint (SA-14) | **done** — [SA-14](01-system-architecture/SA-14-capstone-c4-adr.md) |

**Exit criteria:** Track Foundations studyable; ≥4 foundation lessons complete; architecture judgment + capstone shipped. → **Phase 1 complete.** Next: Phase 2 wave 2.1 (Hono/Bun).

---

## Phase 2 — Backend (Hono / Bun)

| Wave | Topics (IDs) | Status |
|------|----------------|--------|
| 2.1 | `BE-01` Bun · `BE-02` Hono hello · `BE-03` routing & middleware | **done** — [BE-01](02-backend-hono-bun/BE-01-bun-runtime.md), [BE-02](02-backend-hono-bun/BE-02-hono-hello.md), [BE-03](02-backend-hono-bun/BE-03-routing-middleware.md) |
| 2.2 | `BE-04` Zod · `BE-05` errors · `BE-06` auth session/JWT | **done** — [BE-04](02-backend-hono-bun/BE-04-zod-validation.md), [BE-05](02-backend-hono-bun/BE-05-error-model.md), [BE-06](02-backend-hono-bun/BE-06-auth-session-jwt.md) |
| 2.3 | `BE-07` composition root · `BE-08` workers/queues · `BE-09` API versioning | **done** — [BE-07](02-backend-hono-bun/BE-07-composition-root-di.md), [BE-08](02-backend-hono-bun/BE-08-workers-queues.md), [BE-09](02-backend-hono-bun/BE-09-api-versioning.md) |
| 2.4 | `BE-10`–`BE-14` uploads, idempotency, tests, observability, Bun CTO | **done** — [BE-10](02-backend-hono-bun/BE-10-uploads-webhooks.md) … [BE-14](02-backend-hono-bun/BE-14-bun-cto.md) |

**Exit criteria:** learner can explain Hono pipeline matching `tech-space/backend-architecture.md`. → **Phase 2 complete** (BE-01–BE-14). Next: Phase 3 frontend.

---

## Phase 3 — Frontend (React / Next.js)

| Wave | Topics | Status |
|------|--------|--------|
| 3.1 | `FE-01` mental model · `FE-02` hooks & state · `FE-03` data fetching | **done** — [FE-01](03-frontend-react-next/FE-01-react-mental-model.md), [FE-02](03-frontend-react-next/FE-02-hooks-state.md), [FE-03](03-frontend-react-next/FE-03-data-fetching.md) |
| 3.2 | `FE-04` Next App Router · `FE-05` RSC vs client · `FE-06` forms & mutations | **done** — [FE-04](03-frontend-react-next/FE-04-next-app-router.md), [FE-05](03-frontend-react-next/FE-05-rsc-client.md), [FE-06](03-frontend-react-next/FE-06-forms-mutations.md) |
| 3.3 | `FE-07` FSD · `FE-08` performance · `FE-09` a11y | **done** — [FE-07](03-frontend-react-next/FE-07-fsd-feature-folders.md), [FE-08](03-frontend-react-next/FE-08-performance.md), [FE-09](03-frontend-react-next/FE-09-a11y-i18n.md) |
| 3.4 | `FE-10` BFF / auth UX · `FE-11` CTO SPA vs Next vs mobile | **done** — [FE-10](03-frontend-react-next/FE-10-auth-ux-bff.md), [FE-11](03-frontend-react-next/FE-11-cto-spa-next-mobile.md) |

**Exit criteria:** learner can defend SPA vs Next vs Capacitor, wire auth UX without treating the UI as the security boundary, and optionally use Next as a web BFF. → **Phase 3 complete** (FE-01–FE-11). Next: Phase 4 data stores.

---

## Phase 4 — Data stores

| Wave | Topics | Status |
|------|--------|--------|
| 4.1 | `DB-01` SQL core · `DB-02` Postgres essentials · `DB-03` MariaDB differences | **done** — [DB-01](04-data-stores/DB-01-sql-core.md), [DB-02](04-data-stores/DB-02-postgres-essentials.md), [DB-03](04-data-stores/DB-03-mariadb-differences.md) |
| 4.2 | `DB-04` SQLite/libSQL · `DB-05` migrations · `DB-06` indexing & EXPLAIN | **done** — [DB-04](04-data-stores/DB-04-sqlite-libsql.md), [DB-05](04-data-stores/DB-05-migrations.md), [DB-06](04-data-stores/DB-06-indexes-explain.md) |
| 4.3 | `DB-07` transactions · `DB-08` port+adapters (link ADR 0002) | **done** — [DB-07](04-data-stores/DB-07-transactions-isolation.md), [DB-08](04-data-stores/DB-08-port-adapters.md) |
| 4.4 | `DB-09` backups/HA · `DB-10` CTO: pick engine per environment | **done** — [DB-09](04-data-stores/DB-09-backups-ha.md), [DB-10](04-data-stores/DB-10-cto-engine-pick.md) |

**Exit criteria:** learner can defend multi-engine ports (ADR 0002), migrate/index/transact safely, restore with RPO/RTO, and pick engines per environment. → **Phase 4 complete** (DB-01–DB-10). Next: Phase 5 platform.

---

## Phase 5 — Platform (Docker → K8s → Terraform)

| Wave | Topics | Status |
|------|--------|--------|
| 5.1 | `PL-01` containers · `PL-02` Dockerfile best practices · `PL-03` Compose local stack | **done** — [PL-01](05-platform-infra/PL-01-containers.md), [PL-02](05-platform-infra/PL-02-dockerfile.md), [PL-03](05-platform-infra/PL-03-compose-local.md) |
| 5.2 | `PL-04` networking/volumes · `PL-05` K8s mental model · `PL-06` Deployments/Services | **done** — [PL-04](05-platform-infra/PL-04-networks-volumes-healthchecks.md), [PL-05](05-platform-infra/PL-05-k8s-mental-model.md), [PL-06](05-platform-infra/PL-06-deployments-services.md) |
| 5.3 | `PL-07` Ingress/config/secrets · `PL-08` Terraform basics · `PL-09` modules & state | **done** — [PL-07](05-platform-infra/PL-07-ingress-config-secrets.md), [PL-08](05-platform-infra/PL-08-terraform-basics.md), [PL-09](05-platform-infra/PL-09-terraform-modules.md) |
| 5.4 | `PL-10` GitOps overview · `PL-11` CTO: Compose vs K8s vs PaaS | **done** — [PL-10](05-platform-infra/PL-10-gitops.md), [PL-11](05-platform-infra/PL-11-cto-compose-k8s-paas.md) |

**Exit criteria:** learner can run Compose locally, explain K8s Deployments/Services/Ingress, sketch Terraform modules/state, describe GitOps, and defend PaaS vs K8s vs Compose-for-prod. → **Phase 5 complete** (PL-01–PL-11). Next: Phase 6 CI/CD.

---

## Phase 6 — CI/CD

| Wave | Topics | Status |
|------|--------|--------|
| 6.1 | `CI-01` pipeline anatomy · `CI-02` lint/type/test · `CI-03` build artifacts | **done** — [CI-01](06-cicd/CI-01-pipeline-anatomy.md), [CI-02](06-cicd/CI-02-lint-type-test.md), [CI-03](06-cicd/CI-03-build-artifacts.md) |
| 6.2 | `CI-04` environments · `CI-05` preview deploys · `CI-06` release strategies | **done** — [CI-04](06-cicd/CI-04-environments-secrets.md), [CI-05](06-cicd/CI-05-preview-envs.md), [CI-06](06-cicd/CI-06-release-strategies.md) |
| 6.3 | `CI-07` monorepo pipelines (Turborepo) · `CI-08` supply chain security | **done** — [CI-07](06-cicd/CI-07-monorepo-turborepo.md), [CI-08](06-cicd/CI-08-supply-chain.md) |
| 6.4 | `CI-09` CTO: DORA metrics & change fail rate | **done** — [CI-09](06-cicd/CI-09-dora-metrics.md) |

**Exit criteria:** learner can sketch verify→artifact→promote, gate PRs, build digests, manage env secrets/previews, choose release strategies, run Turbo-aware CI, harden supply chain, and defend delivery with DORA + change fail rate. → **Phase 6 complete** (CI-01–CI-09). Next: Phase 7 wave 7.1.

---

## Phase 7 — Security + Observability + Quality

| Wave | Topics | Status |
|------|--------|--------|
| 7.1 | `SEC-01` threat modeling · `SEC-02` authn/authz/RLS · `SEC-03` secrets · `SEC-04` OWASP→Hono/Next | **done** — [SEC-01](07-security/SEC-01-threat-modeling.md), [SEC-02](07-security/SEC-02-authn-authz.md), [SEC-03](07-security/SEC-03-secrets.md), [SEC-04](07-security/SEC-04-owasp-hono-next.md) |
| 7.2 | `OBS-01` triad · `OBS-02` structured logs · `OBS-03` RED/USE · `OBS-04` tracing · `OBS-05` SLOs/error budgets | **done** — [OBS-01](08-observability/OBS-01-logs-metrics-traces.md), [OBS-02](08-observability/OBS-02-structured-logging.md), [OBS-03](08-observability/OBS-03-red-use-metrics.md), [OBS-04](08-observability/OBS-04-distributed-tracing.md), [OBS-05](08-observability/OBS-05-slos-error-budgets.md) |
| 7.3 | `QA-01` pyramid · `QA-02` unit seams · `QA-03` integration · `QA-04` contracts · `QA-08` load/soak | **done** — [QA-01](09-quality-testing/QA-01-testing-pyramid.md), [QA-02](09-quality-testing/QA-02-unit-seams.md), [QA-03](09-quality-testing/QA-03-integration.md), [QA-04](09-quality-testing/QA-04-contract-tests.md), [QA-08](09-quality-testing/QA-08-load-soak.md) |

**Exit criteria (7.1):** learner can STRIDE a feature, separate authn/authz (with RLS sketch), manage secrets without baking them into artifacts, and map OWASP Top 10 onto this stack. → **Wave 7.1 complete.**

**Exit criteria (7.2):** learner can explain logs/metrics/traces, ship structured Hono logs with requestId, apply RED/USE, propagate traces web→API→DB, and define an SLI/SLO with error-budget policy. → **Wave 7.2 complete.**

**Exit criteria (7.3):** learner can shape a monorepo testing pyramid, unit-test domain seams, run DB/HTTP integration, lock web↔API contracts, and run basic load/soak against SLOs. → **Wave 7.3 complete.** → **Phase 7 complete.** Next: Phase 8 wave 8.1.

---

## Phase 8 — Product delivery + Soft skills

| Wave | Topics | Status |
|------|--------|--------|
| 8.1 | `PD-01` tech spec · `PD-02` ADRs · `PD-03` RFCs · `PD-05` estimation · `PD-07` incident command | **done** — [PD-01](10-product-delivery/PD-01-tech-spec.md), [PD-02](10-product-delivery/PD-02-adrs.md), [PD-03](10-product-delivery/PD-03-rfcs.md), [PD-05](10-product-delivery/PD-05-estimation.md), [PD-07](10-product-delivery/PD-07-incident-command.md) |
| 8.2 | `SS-01` written/stakeholder comms · `SS-03` feedback · `SS-04` mentoring · `SS-05` conflict | **done** — [SS-01](11-soft-skills-leadership/SS-01-written-comms.md), [SS-03](11-soft-skills-leadership/SS-03-feedback.md), [SS-04](11-soft-skills-leadership/SS-04-mentoring.md), [SS-05](11-soft-skills-leadership/SS-05-conflict.md) |
| 8.3 | `SS-08` cross-team · `SS-09` interviewing/hiring loops · `SS-10` psychological safety / eng culture | **done** — [SS-08](11-soft-skills-leadership/SS-08-cross-team.md), [SS-09](11-soft-skills-leadership/SS-09-interviewing.md), [SS-10](11-soft-skills-leadership/SS-10-psych-safety.md) |

**Exit criteria (8.1):** learner can write a tech spec, record sticky ADRs, run RFCs/design reviews, estimate with ranges under uncertainty, and command an incident to restore service. → **Wave 8.1 complete.**

**Exit criteria (8.2):** learner can write for stakeholders with BLUF, give/receive actionable feedback, mentor/pair with a goal, and resolve tech conflict via interests → decide → commit. → **Wave 8.2 complete.**

**Exit criteria (8.3):** learner can collaborate across team seams, run a structured hiring loop with evidence-based debriefs, and build culture that pairs psychological safety with a high quality bar. → **Wave 8.3 complete.** → **Phase 8 complete.** Next: Phase 9 wave 9.1.

---

## Phase 9 — CTO executive

| Wave | Topics | Status |
|------|--------|--------|
| 9.1 | `CTO-01` role/stage · `CTO-02` strategy/principles/portfolio · `CTO-03` build vs buy vs partner | **done** — [CTO-01](12-cto-executive/CTO-01-cto-owns.md), [CTO-02](12-cto-executive/CTO-02-tech-strategy.md), [CTO-03](12-cto-executive/CTO-03-build-vs-buy.md) |
| 9.2 | `CTO-04` org design · `CTO-05` hiring/leveling · `CTO-06` vendors/cloud | **done** — [CTO-04](12-cto-executive/CTO-04-org-design.md), [CTO-05](12-cto-executive/CTO-05-hiring-leveling.md), [CTO-06](12-cto-executive/CTO-06-vendors-cloud.md) |
| 9.3 | `CTO-07` FinOps · `CTO-08` risk/compliance · `CTO-09` board/CEO narrative | **done** — [CTO-07](12-cto-executive/CTO-07-finops.md), [CTO-08](12-cto-executive/CTO-08-risk-compliance.md), [CTO-09](12-cto-executive/CTO-09-board-ceo.md) |
| 9.4 | `CTO-12` Capstone: 6-month marketplace eng strategy (arch + org + portfolio + risk + board) | **done** — [CTO-12](12-cto-executive/CTO-12-capstone-marketplace.md) |

**Exit criteria (9.1):** learner can fit the CTO role to stage, write tech strategy/principles/portfolio with kill criteria, and decide build vs buy vs partner with TCO and exit. → **Wave 9.1 complete.**

**Exit criteria (9.2):** learner can design stage-fit eng org shapes, plan hiring/leveling against portfolio bets, and govern vendors/cloud with inventory, IAM, and exit awareness. → **Wave 9.2 complete.**

**Exit criteria (9.3):** learner can steer eng cost with FinOps narratives, run a living risk/compliance posture with insured decisions, and brief CEO/board with BLUF, options, and asks. → **Wave 9.3 complete.**

**Exit criteria (9.4):** learner produces an integrated 6-month marketplace eng pack (strategy, C4, org/hiring, portfolio, risk/FinOps, board packet, ADR) that stays blueprint-aligned. → **Wave 9.4 complete.** → **Phase 9 complete.** Optional: CTO-10 / CTO-11.

---

## Suggested session cadence

| Session | Do |
|---------|----|
| A | Complete Phase 1.1 (4 foundation lessons) |
| B | Phase 2.1–2.2 backend |
| C | Phase 3 frontend (FE-01–FE-11) ✅ |
| D | Phase 4 data (DB-01–DB-10) ✅ |
| E | Phase 5 platform (PL-01–PL-11) ✅ |
| F | Phase 6 CI/CD ✅ (CI-01–CI-09) |
| G | Phase 7 ✅ (security · observability · quality) |
| H | Phases 0–9 ✅ |
| I | Optional backlog B1–B8 — [`BACKLOG.md`](BACKLOG.md) |

---

## Optional backlog (category-map leftovers)

| Wave | Work | Status |
|------|------|--------|
| B1 | Foundations leftovers: FD-01 · FD-04 · FD-07 · FD-08 · FD-09 · FD-10 | **done** |
| B2 | SA-09 · SA-11 · FE-12 · FE-13 | **done** |
| B3 | SEC-05 … SEC-08 | **done** |
| B4 | SEC-09 … SEC-12 | **done** |
| B5 | OBS-06 … OBS-10 | **done** |
| B6 | QA-05 · QA-06 · QA-07 · QA-09 · QA-10 | **done** |
| B7 | PD-04 · PD-06 · PD-08 · PD-09 · PD-10 | **done** |
| B8 | SS-02 · SS-06 · SS-07 · SS-11 · SS-12 · CTO-10 · CTO-11 | **done** |

Say **“implement backlog wave B1”** (or Phase N wave X for historical waves). Live status: [`BACKLOG.md`](BACKLOG.md).
