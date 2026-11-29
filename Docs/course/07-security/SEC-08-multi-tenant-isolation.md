# SEC-08 — Multi-tenant data isolation patterns

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | Shared schema · tenant_id · authz · Postgres RLS · app predicates |
| Prereqs | [SEC-02](SEC-02-authn-authz.md) · [SEC-05](SEC-05-sql-injection.md) · [DB-02](../04-data-stores/DB-02-postgres-essentials.md) |
| Related Docs | [SEC-01 Threat modeling](SEC-01-threat-modeling.md) · [DB-08 Port+adapters](../04-data-stores/DB-08-port-adapters.md) |

## Learning outcomes

- Choose **shared schema + tenant key** vs DB-per-tenant for year-1 marketplace.
- Enforce isolation in **every query path** (app + optional RLS).
- Test cross-tenant access as a ship blocker.
- Know when RLS is worth the complexity on Postgres vs app-only on libSQL.

---

## 1. Dummy

Tenancy means **Seller A must never read Seller B’s private data** — even with a guessed UUID.

```mermaid
flowchart TB
  Req[Request + identity] --> Authz[Authz: tenant scope]
  Authz --> Repo[Repository query + tenant_id]
  Repo --> DB[(Shared DB)]
```

**Why it exists:** IDOR / cross-tenant leaks are the marketplace nightmare.

---

## 2. When to use / when not

| Pattern | Prefer when | Avoid when |
|---------|-------------|------------|
| Shared schema + `tenant_id` | Year-1 modular monolith | Regulated hard isolation from day 1 |
| Postgres RLS | Defense in depth; shared DB roles | Only engine is libSQL — no RLS |
| DB-per-tenant | Strong compliance / noisy neighbor | Small team, ops cost dominates |

---

## 3. Working

### App-layer rule (always)

```ts
// illustrative — every listing read/write carries seller/tenant from session
await listings.getById({ id, sellerId: ctx.sellerId });
```

Never trust `tenantId` from the client body alone.

### RLS (Postgres depth)

```sql
-- illustrative
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
-- policy: seller_id = current_setting('app.seller_id')::uuid
```

Set claim on connection in the adapter; use constrained DB role.

### Worst vs best

```text
❌ WHERE id = $1  -- no owner check
✅ WHERE id = $1 AND seller_id = $2
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Forgot tenant on JOIN/report query | Checklist + lint heuristic; integration tests |
| Admin break-glass | Explicit role + audit log |
| Caching cross-tenant | Cache keys include tenant |

**Test matrix:** user A token + user B resource id → 404/403, never 200 with B’s data.

---

## 5. Professional / CTO

Isolation strategy is an **ADR**, not a style preference. Start shared schema; add RLS when blast radius justifies. DB-per-tenant is an ops tax — buy only for real compliance or isolation SLAs.

**ADR triggers:** first multi-tenant prod data; enabling RLS; tenant → region split.

---

## Exercises

1. **Dummy:** One cross-tenant attack on listings.
2. **Working:** Write the authz predicate for “update my listing.”
3. **CTO memo:** Shared schema vs DB-per-tenant for 3-eng marketplace.

## Related

- [SEC-05 SQL](SEC-05-sql-injection.md) · [SEC-09 Privacy](SEC-09-privacy-basics.md) · [SEC-02 Authz](SEC-02-authn-authz.md)
