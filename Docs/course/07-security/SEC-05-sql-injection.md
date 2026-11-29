# SEC-05 — SQL injection & parameterized queries

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | Parameterized SQL · Zod · DB adapters · Postgres / MariaDB / libSQL |
| Prereqs | [SEC-04](SEC-04-owasp-hono-next.md) · [DB-01](../04-data-stores/DB-01-sql-core.md) · [BE-04](../02-backend-hono-bun/BE-04-zod-validation.md) |
| Related Docs | [DB-08 Port+adapters](../04-data-stores/DB-08-port-adapters.md) · [SEC-02 Authz](SEC-02-authn-authz.md) |

## Learning outcomes

- Explain SQL injection as **untrusted input becoming SQL structure**.
- Use **bound parameters only** in adapters — never string-concatenated user values.
- Keep dynamic identifiers (sort columns, table names) on an **allowlist**, not interpolation.
- Test the dangerous paths (search, filters, admin tools) as security seams.

---

## 1. Dummy

```text
❌ "SELECT * FROM listings WHERE title LIKE '%" + q + "%'"
✅ "SELECT * FROM listings WHERE title LIKE $1"  ·  params: ['%' + q + '%']
```

```mermaid
flowchart LR
  User[User input] --> Zod[Zod validate]
  Zod --> UC[Use case]
  UC --> Adapter[DB adapter]
  Adapter -->|bound params| DB[(Engine)]
```

**Why it exists:** one concatenated query can dump or rewrite the marketplace.

---

## 2. When to use / when not

| Prefer | Avoid |
|--------|--------|
| Parameterized queries always | Building SQL with template strings + user data |
| Allowlists for ORDER BY / columns | Passing client column names into SQL |
| ORM/query builder with bindings | “Just this once” raw admin scripts from HTTP |

---

## 3. Working

### Adapter rule

```ts
// packages/db — illustrative
await client.execute({
  sql: `select id, title from listings where seller_id = ? and status = ?`,
  args: [sellerId, status],
});
```

### Dynamic sort (safe pattern)

```ts
const SORT = { created: "created_at", price: "price_cents" } as const;
const col = SORT[input.sort] ?? SORT.created; // allowlist only
```

### Worst vs best

```text
❌ String-build WHERE from query-string filters
✅ Zod DTO → typed filters → bound SQL in adapter
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| LIKE wildcards DoS | Cap length; escape `%`/`_` if needed |
| Multi-statement drivers | Disable multi-statements; least privilege DB user |
| Logs with full SQL + secrets | Redact; never log raw passwords |

**Seams to test:** search `q`, filter enums, internal “raw report” endpoints.

---

## 5. Professional / CTO

Injection is mostly **solved by discipline + review**, not a product. Budget: lint heuristics for raw SQL, contract tests with malicious strings, least-privilege DB roles. One incident costs more than parameterized defaults.

**ADR triggers:** introducing a raw-SQL reporting path; new query builder.

---

## Exercises

1. **Dummy:** Rewrite one unsafe LIKE query with a parameter.
2. **Working:** Design allowlisted sort for listings list API.
3. **CTO memo:** Why “ORM means no injection” is incomplete.

## Related

- [SEC-06 XSS/CSRF](SEC-06-xss-csrf.md) · [SEC-04 OWASP](SEC-04-owasp-hono-next.md) · [DB-08](../04-data-stores/DB-08-port-adapters.md)
