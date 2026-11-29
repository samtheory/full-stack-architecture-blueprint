# QA-06 — Test data & fixtures

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Factories · seeds · test-kit · isolation · cleanup |
| Prereqs | [QA-03](QA-03-integration.md) · [QA-05](QA-05-e2e-playwright.md) · [DB-05](../04-data-stores/DB-05-migrations.md) |
| Related Docs | [QA-02 Seams](QA-02-unit-seams.md) · [SEC-08 Tenancy](../07-security/SEC-08-multi-tenant-isolation.md) |

## Learning outcomes

- Prefer **factories** over copied SQL dumps for most tests.
- Isolate tenants/users so tests don’t collide.
- Share a thin **test-kit** helpers package — not production domain leakage.
- Clean up or use transactional rollback where safe.

---

## 1. Dummy

```text
factory(listing, { sellerId }) → predictable rows → assert → cleanup
```

```mermaid
flowchart LR
  Factory[Factory / seed] --> Test[Test]
  Test --> Assert[Assert]
  Assert --> Clean[Rollback / delete]
```

**Why it exists:** brittle shared DB state causes flakes and false reds.

---

## 2. When to use / when not

| Factories / seeds | Avoid |
|-------------------|-------|
| Integration / E2E | Hand-editing prod dumps in CI |
| Multi-tenant cases | Global mutable singleton data |

---

## 3. Working

| Pattern | Use |
|---------|-----|
| Builder/factory | Unit + integration |
| Migration + seed script | Local/dev + E2E baseline |
| Per-test tenant ids | Parallel CI |

### test-kit sketch

```text
packages/test-kit → createUser, createListing, authHeader
❌ import Hono routes into domain tests via kit
```

### Worst vs best

```text
❌ One shared “admin@test.com” for all suites
✅ Unique ids per test; explicit fixtures
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Order-dependent tests | No shared writable globals |
| PII in fixtures | Synthetic data only ([SEC-09](../07-security/SEC-09-privacy-basics.md)) |
| Schema drift | Factories follow migrations |

---

## 5. Professional / CTO

Fixture quality is **hidden CI cost**. Budget a test-kit owner; delete dead seeds. Parallelism without isolation = flake tax.

**ADR triggers:** shared test DB service; snapshot DB for E2E.

---

## Exercises

1. **Dummy:** Why unique tenant ids help parallel CI.
2. **Working:** Factory API for listing + seller.
3. **CTO memo:** Dump restore vs factories for this monorepo.

## Related

- [QA-07 Flaky](QA-07-flaky-policy.md) · [QA-05 E2E](QA-05-e2e-playwright.md)
