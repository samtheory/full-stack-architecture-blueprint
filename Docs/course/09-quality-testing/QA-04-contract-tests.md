# QA-04 — Contract tests (web ↔ API)

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | `packages/contracts` · Zod · consumer/provider checks · Vitest |
| Prereqs | [QA-01](QA-01-testing-pyramid.md) · [BE-04](../02-backend-hono-bun/BE-04-zod-validation.md) · [BE-09](../02-backend-hono-bun/BE-09-api-versioning.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [FE-06 Forms](../03-frontend-react-next/FE-06-forms-mutations.md) · [CI-07 Turbo](../06-cicd/CI-07-monorepo-turborepo.md) |

## Learning outcomes

- Treat **`packages/contracts`** as the shared language between Next/mobile and Hono.
- Prove **provider** (API) and **consumer** (web) agree on request/response shapes.
- Catch breaking changes **before** E2E or production.
- Version contracts deliberately (`/v1`, expand/contract) without silent drift.

---

## 1. Dummy

A contract test asks: **if the web sends this, will the API accept it — and vice versa?**

```mermaid
flowchart LR
  Web[Next / mobile] -->|Zod types| Contracts[packages/contracts]
  API[Hono /v1] -->|Zod parse| Contracts
  Test[Contract suite] --> Contracts
```

**Why it exists:** UI and API evolving separately is how “works on my machine” becomes 400s in staging.

---

## 2. When to use / when not

| Contract-test when | Skip / thinner when |
|--------------------|---------------------|
| Shared DTO changes (listing, order, auth errors) | Pure private server helpers |
| Multiple consumers (web + Capacitor) | Single throwaway script |
| OpenAPI/Zod is the public surface | Internal-only refactor with no wire change |

**When not:** full Pact brokerage on day one — start with shared Zod + round-trip fixtures; graduate if teams split repos.

---

## 3. Working

### Shared schema (source of truth)

```ts
// packages/contracts — sketch
export const listingCreateSchema = z.object({
  titleEn: z.string().min(1).max(120),
  titleFa: z.string().min(1).max(120),
});
export type ListingCreate = z.infer<typeof listingCreateSchema>;

export const apiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  requestId: z.string().optional(),
});
```

Hono validates with the same schema ([BE-04](../02-backend-hono-bun/BE-04-zod-validation.md)); Next forms infer types ([FE-06](../03-frontend-react-next/FE-06-forms-mutations.md)).

### Provider tests (API)

```ts
it("POST /v1/listings accepts ListingCreate fixture", async () => {
  const body = listingCreateFixture(); // from contracts/test fixtures
  const res = await app.request("/v1/listings", {
    method: "POST",
    headers: { "content-type": "application/json", ...auth },
    body: JSON.stringify(body),
  });
  expect(res.status).toBe(201);
  expect(listingSchema.safeParse(await res.json()).success).toBe(true);
});
```

### Consumer tests (web)

```ts
it("maps API listing JSON into UI model", () => {
  const parsed = listingSchema.parse(apiListingFixture);
  expect(toListingCard(parsed).title).toBe(parsed.titleEn);
});
```

Optional: generate fixture from schema (fast-check / zod-fixture) later ([QA-09](README.md)).

### Breaking change discipline

| Change | Safe? |
|--------|-------|
| Add optional field | Usually yes (expand) |
| Remove/rename required field | No — version or dual-read ([BE-09](../02-backend-hono-bun/BE-09-api-versioning.md)) |
| Tighten validation | May break old clients — advertise |

### Turbo / CI

```text
contracts change → dependents typecheck + test ([CI-07](../06-cicd/CI-07-monorepo-turborepo.md))
Required check: packages/contracts + apps/api + apps/web contract suites
```

### Worst vs best

```text
❌ Duplicate interfaces in web and api that “look the same”
✅ One Zod module; both import
❌ Only TypeScript compile as contract
✅ Runtime parse on the boundary + fixture tests
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Types-only drift (`as` casts) | Runtime `safeParse` at edges |
| Fixtures hand-written wrong | Build from schema; golden files in contracts |
| Mobile left behind | Same contracts package in Capacitor app |
| Error shape churn | Stabilize `apiErrorSchema` ([BE-05](../02-backend-hono-bun/BE-05-error-model.md)) |

### Adapter contracts vs HTTP contracts

| Kind | Lesson |
|------|--------|
| HTTP/DTO | This lesson |
| Repository port | [DB-08](../04-data-stores/DB-08-port-adapters.md) / [QA-03](QA-03-integration.md) |

Both are “contracts” — don’t conflate them in one suite name without clarity.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | Shared Zod package + provider/consumer Vitest |
| Multi-repo later | Consider Pact/broker; don’t split before pain |
| Governance | Contract change in PR description checklist |

**ADR triggers:** OpenAPI generation from Zod · external public API SLA · Pact adoption.

**Automate:** CI fails if `apps/web` imports API-local types instead of contracts (lint boundary).

**Narrative:** “The wire format is a package — not a hallway conversation.”

---

## Exercises

1. **Dummy:** Why isn’t TypeScript compile alone a contract test?
2. **Working:** Sketch provider + consumer asserts for `apiErrorSchema` including `requestId`.
3. **CTO memo:** When to version `/v2` vs expand `/v1` for a field rename.

## Related

- [QA-01 Pyramid](QA-01-testing-pyramid.md) · [QA-03 Integration](QA-03-integration.md) · [QA-08 Load](QA-08-load-soak.md)
- [BE-04 Zod](../02-backend-hono-bun/BE-04-zod-validation.md) · [BE-09 Versioning](../02-backend-hono-bun/BE-09-api-versioning.md)
