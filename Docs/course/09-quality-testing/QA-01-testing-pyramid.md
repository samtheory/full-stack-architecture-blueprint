# QA-01 — Testing pyramid for monorepos

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Vitest · Turbo filters · pnpm workspaces · few E2E |
| Prereqs | [CI-02](../06-cicd/CI-02-lint-type-test.md) · [CI-07](../06-cicd/CI-07-monorepo-turborepo.md) · [BE-12](../02-backend-hono-bun/BE-12-testing-hono.md) |
| Related Docs | [`../../tech-space/tooling.md`](../../tech-space/tooling.md) · [`../../knowledge/architecture-styles/monorepo.md`](../../knowledge/architecture-styles/monorepo.md) · [`../../../turbo.json`](../../../turbo.json) |

## Learning outcomes

- Shape a **pyramid**: many fast unit tests, fewer integration/contract, rare E2E/load.
- Map layers onto **this monorepo** (domain, Hono, adapters, Next, contracts package).
- Wire **Turbo/`--filter`** so CI pays for affected packages ([CI-07](../06-cicd/CI-07-monorepo-turborepo.md)).
- Know what *not* to put in the pyramid (manual-only, e2e-only confidence).

---

## 1. Dummy

Tests are a portfolio: **cheap and many** at the bottom; **expensive and few** at the top.

```mermaid
flowchart TB
  E2E[E2E / Playwright — few]
  Load[Load / soak — fewer still]
  Contract[Contract — web↔API / adapter]
  Integ[Integration — HTTP + DB]
  Unit[Unit — domain / Zod / pure]
  E2E --- Contract
  Load --- Contract
  Contract --- Integ
  Integ --- Unit
```

**Why it exists:** an inverted pyramid (everything E2E) freezes delivery and still misses edge cases.

---

## 2. When to use / when not

| Layer | Prefer for | Avoid using for |
|-------|------------|-----------------|
| Unit | Domain rules, Zod schemas, pure mappers | Proving Postgres indexes |
| App HTTP (`app.request`) | Status, authz, envelopes ([BE-12](../02-backend-hono-bun/BE-12-testing-hono.md)) | Pixel-perfect UI |
| Integration | Real adapter + test DB | Every pure function |
| Contract | Shared Zod / consumer-provider pact ([QA-04](QA-04-contract-tests.md)) | Replacing unit tests |
| E2E | One happy path + 1–2 critical risks ([QA-05](README.md)) | Full authz matrix |
| Load | Capacity / SLO risk ([QA-08](QA-08-load-soak.md)) | PR required checks by default |

**When not:** requiring green Playwright for every docs-only PR.

---

## 3. Working

### Monorepo placement

| Package / app | Primary tests |
|---------------|---------------|
| `packages/domain` (or application) | Unit — pure use cases |
| `packages/contracts` | Schema unit + contract fixtures |
| `apps/api` (Hono) | `createApp(deps)` + `app.request`; few DB integration |
| DB adapters | Adapter contract suite ([DB-08](../04-data-stores/DB-08-port-adapters.md)) |
| `apps/web` (Next) | Component/unit; thin BFF tests; E2E at repo root or web |

### CI shape

```text
PR:   lint + typecheck + unit/contract (Turbo filter)
main: + selected integration
nightly / pre-release: E2E smoke + optional load
```

Aligns with [CI-02](../06-cicd/CI-02-lint-type-test.md).

### Confidence vs cost

| Goal | Prefer |
|------|--------|
| Authz IDOR matrix | Unit/app tests ([SEC-02](../07-security/SEC-02-authn-authz.md)) |
| “Checkout works in browser” | One Playwright journey |
| “p95 under load” | [QA-08](QA-08-load-soak.md) in staging |

### Worst vs best

```text
❌ Only Postman + staging click-throughs
✅ Pyramid with createApp fakes + shared contracts
❌ 200 E2E covering every validation message
✅ Zod unit tests + 1 E2E happy path
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Flaky E2E blocking merges | Quarantine policy ([QA-07](README.md)); move assert down |
| Filter skips dependents | Turbo `dependsOn` / package.json deps correct |
| “Integration” that mocks the DB always | Real test DB for adapter suite |

### Test seams (architecture)

Composition root + ports make the pyramid possible — fake listings repo in unit/app; real adapter in integration ([BE-07](../02-backend-hono-bun/BE-07-composition-root-di.md)).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Gate | Unit/contract required on PR; E2E/load gated by risk |
| Metric | Track flaky rate and suite minutes — not only coverage % |
| Narrative | Quality is fast feedback + few irrevocable journeys |

**ADR triggers:** mandatory E2E on every PR · coverage floor · shared `test-kit` package.

**Automate:** `turbo run test --filter=...` in GHA; fail on skipped required projects.

---

## Exercises

1. **Dummy:** Name the pyramid layers from bottom to top.
2. **Working:** Place five marketplace checks (Zod title, IDOR, Postgres adapter, checkout click, p95) on the right layer.
3. **CTO memo:** Why inverted pyramid slows DORA lead time ([CI-09](../06-cicd/CI-09-dora-metrics.md)).

## Related

- [QA-02 Unit](QA-02-unit-seams.md) · [QA-03 Integration](QA-03-integration.md) · [QA-04 Contracts](QA-04-contract-tests.md) · [QA-08 Load](QA-08-load-soak.md)
- [BE-12 Testing Hono](../02-backend-hono-bun/BE-12-testing-hono.md) · [CI-07 Turbo](../06-cicd/CI-07-monorepo-turborepo.md)
