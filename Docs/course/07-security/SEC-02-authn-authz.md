# SEC-02 — Authn vs authz; session hardening & RLS

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | Hono middleware · sessions/JWT · RBAC/ABAC lite · Postgres RLS |
| Prereqs | [SEC-01](SEC-01-threat-modeling.md) · [BE-06](../02-backend-hono-bun/BE-06-auth-session-jwt.md) · [FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md) · [DB-02](../04-data-stores/DB-02-postgres.md) helpful |
| Related Docs | [`../../examples/auth-session/README.md`](../../examples/auth-session/README.md) · [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [`../../tech-space/database-abstraction.md`](../../tech-space/database-abstraction.md) |

## Learning outcomes

- Separate **authentication** (who) from **authorization** (what) in API and data layers.
- Harden **sessions/cookies/JWT** for web + mobile without treating the UI as authority.
- Apply **object-level authz** (no IDOR) and sketch **Postgres RLS** as defense-in-depth.
- Know when app-layer checks alone are enough vs when RLS / tenant keys are required.

---

## 1. Dummy

**Authn** proves identity. **Authz** decides permission. Both must run on the **server** for every protected write.

```mermaid
flowchart TB
  Req[Request] --> Authn{Authenticated?}
  Authn -->|no| E401[401]
  Authn -->|yes| Authz{Allowed on this resource?}
  Authz -->|no| E403[403]
  Authz -->|yes| Handler[Use case]
  Handler --> DB[(DB + optional RLS)]
```

**Why it exists:** “logged-in user” ≠ “may edit this listing.”

---

## 2. When to use / when not

| Pattern | Prefer when | Avoid when |
|---------|-------------|------------|
| Session + HttpOnly cookie | First-party Next web | Mobile-only product with no CSRF plan |
| Bearer JWT (short-lived) | Capacitor / SPA cross-origin | Forever tokens in `localStorage` without XSS story |
| App-layer ownership checks | Modular monolith year-1 | Believing React `if (isOwner)` is enough |
| Postgres RLS | Multi-tenant blast-radius fear; shared DB roles | libSQL/SQLite-only path with no RLS — enforce in app |
| Coarse roles only (`admin`) | Tiny internal tools | Marketplace where every row has an owner |

**When not:** inventing a full policy engine before you have `sellerId === userId` tests.

---

## 3. Working

### Authn vs authz checklist

| Question | Layer |
|----------|-------|
| Is there a valid session / JWT? | Authn middleware |
| Is this user allowed to act on *this* listing/order? | Authz in use case or policy helper |
| Could a stolen DB credential read all tenants? | RLS / separate DB users (depth) |

### Session hardening (web)

| Control | Practice |
|---------|----------|
| Cookie flags | `HttpOnly` · `Secure` (prod) · `SameSite` (Lax/Strict) |
| CSRF | SameSite + token **or** same-origin BFF POSTs ([FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md)) |
| Rotation | New session id on login; invalidate on logout |
| Fixation | Don’t reuse pre-login session id |
| Idle / absolute TTL | Short access; refresh with rotation if used |

### JWT hardening (mobile / SPA)

| Control | Practice |
|---------|----------|
| Lifetime | Short access token (minutes) |
| Storage | Prefer memory / secure store — not long-lived in JS-readable storage if XSS is likely |
| Claims | `sub`, `exp`, `iss`, `aud` verified server-side |
| Revocation | Session version / denylist / short TTL |
| Secrets | Signing key only on server — never `NEXT_PUBLIC_` |

### Object-level authz (kill IDOR)

```ts
// use case — never trust :id alone
const listing = await listings.get(id);
if (!listing || listing.sellerId !== user.id) {
  throw new AppError({ code: "NOT_FOUND", status: 404 }); // or 403 — pick & document
}
```

| Bad | Good |
|-----|------|
| `UPDATE listings SET price=$1 WHERE id=$2` | Also require `seller_id = $userId` |
| Authorize only on collection routes | Check every GET/PATCH/DELETE by id |
| Roles in request body | Roles from server session / IdP claims |

### RLS sketch (Postgres defense-in-depth)

App still authorizes. RLS catches missed filters when using a constrained DB role:

```sql
-- illustrative — enable per tenant/user claim set by the API connection
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

CREATE POLICY listings_owner ON listings
  FOR ALL
  USING (seller_id = current_setting('app.user_id', true)::uuid)
  WITH CHECK (seller_id = current_setting('app.user_id', true)::uuid);
```

```ts
// adapter: set claim then query (transaction-scoped)
await client.query(`SELECT set_config('app.user_id', $1, true)`, [userId]);
```

| Engine | Stance in this blueprint |
|--------|--------------------------|
| **Postgres** | RLS available — use when multi-tenant risk warrants |
| **MariaDB** | Prefer app checks + careful grants; no Postgres-style RLS |
| **libSQL/SQLite** | App-layer ownership mandatory |

Deeper tenant patterns (shared schema vs DB-per-tenant): [SEC-08](SEC-08-multi-tenant-isolation.md).

### Fail closed

```text
Missing auth middleware on a write route → 401 by default
Unknown role → deny
Feature flag ≠ authorization
```

### Worst vs best

```text
❌ Hide admin buttons only in React
✅ Hono rejects; UI mirrors for UX
❌ JWT in localStorage + XSS-prone markdown
✅ HttpOnly session or short bearer + CSP/XSS hygiene ([SEC-04](SEC-04-owasp-hono-next.md))
❌ RLS without app checks (or vice versa forever)
✅ App checks first; RLS when blast radius justifies
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| IDOR on “obscure” admin routes | Same policy helpers; fuzz ids in tests |
| Cookie auth without CSRF plan | BFF same-origin or CSRF token |
| Service role / bypass RLS in prod web path | Separate migrator role vs request role |
| 403 vs 404 leaks existence | Product policy + consistent tests |

### Test seams

- Matrix: anonymous / other user / owner / admin × GET/PATCH/DELETE.
- Integration: with RLS on, wrong `app.user_id` returns zero rows.
- Contract: protected routes never succeed without `Authorization` / session cookie.

### Ops signals

- Burst of 401s → credential stuffing or client bug.
- 200 on cross-tenant ids in staging chaos tests → ship blocker.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | App-layer ownership on every object route; cookie or dual auth port |
| Multi-tenant growth | Add Postgres RLS + constrained DB role |
| Narrative | “UI never authorizes; API does; DB can refuse too” |

**ADR triggers:** IdP choice · mandatory RLS · 404-vs-403 policy · admin impersonation.

**Automate:** authz test matrix in CI; ban `NEXT_PUBLIC_` secrets; lint for raw SQL without tenant predicate (heuristic).

**Cost:** RLS complexity vs one cross-tenant breach — usually cheap insurance once tenancy is real.

---

## Exercises

1. **Dummy:** One sentence each — authn vs authz.
2. **Working:** Write the ownership check + HTTP status choice for `DELETE /v1/listings/:id`.
3. **CTO memo:** App-only authz vs app+RLS for year-1 marketplace — pick one and revisit trigger.

## Related

- [SEC-01 Threat modeling](SEC-01-threat-modeling.md) · [SEC-03 Secrets](SEC-03-secrets.md) · [SEC-04 OWASP](SEC-04-owasp-hono-next.md)
- [BE-06 Auth](../02-backend-hono-bun/BE-06-auth-session-jwt.md) · [FE-10 Auth UX/BFF](../03-frontend-react-next/FE-10-auth-ux-bff.md) · [DB-08 Ports](../04-data-stores/DB-08-ports-adapters.md)
