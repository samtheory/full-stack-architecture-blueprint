# QA-02 — Unit tests at domain / use-case seams

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Vitest · pure domain · Zod · fakes behind ports |
| Prereqs | [QA-01](QA-01-testing-pyramid.md) · [BE-04](../02-backend-hono-bun/BE-04-zod-validation.md) · [BE-07](../02-backend-hono-bun/BE-07-composition-root-di.md) |
| Related Docs | [`../../knowledge/architecture-styles/architecture-rules.md`](../../knowledge/architecture-styles/architecture-rules.md) · [`../../examples/vertical-slice-todo/README.md`](../../examples/vertical-slice-todo/README.md) |

## Learning outcomes

- Put unit tests on **domain rules and use cases**, not on framework guts.
- Inject **fakes** at ports so tests never need Postgres or Hono.
- Cover **Zod contracts** as fast schema gates.
- Keep suites **deterministic** (clock, ids, randomness injected).

---

## 1. Dummy

If business rules need a running server to prove, the seam is wrong — or missing.

```mermaid
flowchart LR
  Test[Vitest] --> UC[createListing use case]
  UC --> Port[ListingsPort fake]
  UC --> Clock[Clock fake]
```

**Why it exists:** marketplace rules (title required, seller owns listing) should fail in milliseconds.

---

## 2. When to use / when not

| Unit-test when | Move up the pyramid when |
|----------------|--------------------------|
| Pure validation / invariants | SQL transaction isolation |
| Authz decision helper | Full cookie/CSRF browser path |
| Price/money formatting | Real Stripe network |

**When not:** asserting React CSS pixels in “unit” files — use the right tool.

---

## 3. Working

### Target seams

| Seam | Assert |
|------|--------|
| Zod schemas in `packages/contracts` | Accept/reject payloads |
| Domain functions | Invariants, calculations |
| Use case + in-memory port | Orchestration + authz checks |
| Error mapping helpers | `code` + status pairing ([BE-05](../02-backend-hono-bun/BE-05-error-model.md)) |

### Fake port sketch

```ts
class InMemoryListings implements ListingsPort {
  items = new Map<string, Listing>();
  async get(id: string) {
    return this.items.get(id) ?? null;
  }
  async save(listing: Listing) {
    this.items.set(listing.id, listing);
  }
}

it("rejects update by non-owner", async () => {
  const listings = new InMemoryListings();
  await listings.save({ id: "L1", sellerId: "A", titleEn: "Bike" });
  await expect(
    updateListing({ listings, clock }, { id: "L1", actorId: "B", titleEn: "X" }),
  ).rejects.toMatchObject({ code: "NOT_FOUND" }); // or FORBIDDEN — match SEC-02 policy
});
```

### Zod as unit tests

```ts
it("listingCreateSchema rejects empty titleEn", () => {
  const r = listingCreateSchema.safeParse({ titleEn: "", titleFa: "الف" });
  expect(r.success).toBe(false);
});
```

### Determinism

| Flaky source | Fix |
|--------------|-----|
| `new Date()` | `clock: () => fixed` |
| `crypto.randomUUID()` | `ids: { next: () => "id-1" }` |
| Locale/timezone | Fixed locale in test setup |

### Worst vs best

```ts
// ❌ Mocking Hono Context internals for business rules
// ❌ Hitting real DB for “title required”
// ✅ Use case + InMemoryListings + fixed clock
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Testing implementation details | Assert outcomes, not private methods |
| Giant shared mutable fake | Reset per test; factory helpers (`test-kit` later [QA-06](README.md)) |
| Duplicating Zod tests in E2E | Keep schema tests here |

### Coverage guidance

Prefer **critical paths and authz** over 100% line vanity. Mutation testing overview: [QA-09](README.md).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Domain/use-case unit tests are non-negotiable for money paths |
| Gate | Required on PR via Turbo |
| Smell | “We need staging to know if titles validate” |

**ADR triggers:** shared `packages/test-kit` · forbidding DB in unit projects.

**Automate:** `vitest` per package; fail CI on focused `.only` if policy adopted.

---

## Exercises

1. **Dummy:** Why inject a clock in unit tests?
2. **Working:** Write the arrange/act/assert outline for “seller cannot delete another’s listing.”
3. **CTO memo:** Coverage % gate vs critical-path unit mandate — pick one.

## Related

- [QA-01 Pyramid](QA-01-testing-pyramid.md) · [QA-03 Integration](QA-03-integration.md) · [QA-04 Contracts](QA-04-contract-tests.md)
- [BE-12 Testing Hono](../02-backend-hono-bun/BE-12-testing-hono.md) · [BE-07 Composition root](../02-backend-hono-bun/BE-07-composition-root-di.md)
