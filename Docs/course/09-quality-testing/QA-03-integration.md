# QA-03 — Integration tests (DB, HTTP)

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Vitest · `app.request` · Compose/testcontainers Postgres · real adapters |
| Prereqs | [QA-01](QA-01-testing-pyramid.md) · [QA-02](QA-02-unit-seams.md) · [BE-12](../02-backend-hono-bun/BE-12-testing-hono.md) · [DB-08](../04-data-stores/DB-08-port-adapters.md) |
| Related Docs | [`../../tech-space/database-abstraction.md`](../../tech-space/database-abstraction.md) · [PL-03 Compose](../05-platform-infra/PL-03-compose-local.md) · [CI-02](../06-cicd/CI-02-lint-type-test.md) |

## Learning outcomes

- Run **HTTP integration** against real Hono wiring with fakes *or* real deps.
- Run **adapter integration** against a real DB engine (Compose / testcontainers).
- Keep integration **narrow** — prove seams, don’t retest all Zod cases.
- Slot integration into CI without making every PR wait on a full cluster.

---

## 1. Dummy

Integration asks: **do our pieces work when glued?** — router↔deps, adapter↔SQL.

```mermaid
flowchart LR
  Vitest --> Hono[createApp + app.request]
  Vitest --> Adapter[PostgresListingsAdapter]
  Adapter --> PG[(Test Postgres)]
```

**Why it exists:** fakes lie about SQL nullability, migrations, and driver quirks.

---

## 2. When to use / when not

| Integration when | Stay unit when |
|------------------|----------------|
| Repository SQL + migrations | Pure title validation |
| Middleware + error envelope + real logger wiring | Authz matrix with in-memory repo |
| Dialect differences (Postgres vs MariaDB flags) | Formatting helpers |

**When not:** spinning Postgres for every pure domain test.

---

## 3. Working

### Layer A — HTTP with fakes (still “integration” of router)

Already in [BE-12](../02-backend-hono-bun/BE-12-testing-hono.md): `createApp({ listings: fake, authVerifier })` + `app.request`. Proves HTTP mapping without DB.

### Layer B — Adapter + real DB

```ts
// sketch — run against Compose Postgres or testcontainers
const adapter = createListingsAdapter({ url: process.env.TEST_DATABASE_URL! });
await migrate(adapter); // or shared test migrator

it("round-trips a listing", async () => {
  const created = await adapter.save(sampleListing);
  const got = await adapter.get(created.id);
  expect(got).toMatchObject({ titleEn: sampleListing.titleEn });
});
```

Contract assertions every adapter must pass: [DB-08](../04-data-stores/DB-08-port-adapters.md).

### Layer C — HTTP + real adapter (few)

```text
createApp({ listings: postgresAdapter, authVerifier: testAuth })
→ POST /v1/listings → GET by id
One smoke per critical resource — not the whole matrix
```

### Environment

| Approach | Use |
|----------|-----|
| `infra/` Compose Postgres | Local + CI service container |
| Testcontainers | Dynamic port; good isolation |
| Shared staging DB | Avoid for automated suites — flakes and data fights |

### CI placement

```text
PR (optional / labeled): adapter integration
main / nightly: HTTP+DB smoke
Always on PR: unit + app.request with fakes
```

### Worst vs best

```text
❌ “Integration” suite that mocks the DB driver
✅ Real SQL against migrated schema
❌ Full marketplace clickpath in Vitest+DB
✅ Round-trip + one authz SQL filter proof
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Order-dependent tests | Truncate/transaction rollback per test |
| Migration drift | Same migrator as prod path ([DB-05](../04-data-stores/DB-05-migrations.md)) |
| Slow suite | Parallel DBs or shard; keep count small |
| RLS untested | Set `app.user_id` claim in integration ([SEC-02](../07-security/SEC-02-authn-authz.md)) |

### Test seams

- Factory: `withTestDb(async (db) => { ... })`.
- Prefer transactional tests when engine allows.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | Adapter contract + Compose in CI for Postgres path |
| Multi-engine | Contract suite on each adapter you ship ([DB-10](../04-data-stores/DB-10-cto-engine-pick.md)) |
| Cost | Minutes of CI < incident from untested SQL |

**ADR triggers:** testcontainers vs Compose service · forbidding shared staging for CI.

**Automate:** migrate-up before suite; fail if `TEST_DATABASE_URL` missing when job selected.

---

## Exercises

1. **Dummy:** What does adapter integration prove that an in-memory fake cannot?
2. **Working:** List three assertions for a listings Postgres adapter contract.
3. **CTO memo:** PR-required DB integration vs main-only — recommendation.

## Related

- [QA-02 Unit](QA-02-unit-seams.md) · [QA-04 Contracts](QA-04-contract-tests.md) · [QA-08 Load](QA-08-load-soak.md)
- [BE-12 Testing Hono](../02-backend-hono-bun/BE-12-testing-hono.md) · [DB-08 Ports](../04-data-stores/DB-08-port-adapters.md)
