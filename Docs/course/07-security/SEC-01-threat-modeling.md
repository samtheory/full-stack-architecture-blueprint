# SEC-01 — Threat modeling lite (STRIDE for a feature)

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | STRIDE · data-flow sketch · marketplace feature boundaries |
| Prereqs | [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) · [BE-06 Auth](../02-backend-hono-bun/BE-06-auth-session-jwt.md) helpful |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [SEC-04 OWASP](SEC-04-owasp-hono-next.md) |

## Learning outcomes

- Run a **30-minute STRIDE** pass on one feature before coding authz or storage.
- Draw a tiny **data-flow** (actors → Next/Hono → DB) and mark trust boundaries.
- Turn threats into **controls** you can implement or defer with an explicit risk note.
- Know when a full threat-model workshop is overkill vs when skipping it is negligence.

---

## 1. Dummy

Threat modeling asks: **who can hurt this feature, and how?** — before you invent middleware.

```mermaid
flowchart LR
  User[Buyer / seller] --> Web[Next web]
  Mobile[Mobile] --> API[Hono /v1]
  Web --> API
  API --> DB[(Postgres)]
  Attacker[Attacker] -.-> Web
  Attacker -.-> API
```

**Why it exists:** most “security bugs” are design misses (wrong trust, missing check), not exotic crypto.

---

## 2. When to use / when not

| Threat-model when | Skip or miniaturize when |
|-------------------|--------------------------|
| New money / PII / admin / upload path | Pure UI copy change |
| Crossing a trust boundary (browser → API → DB) | Internal rename with same authz |
| Multi-tenant marketplace listing/order | Spike that never leaves laptop |
| Before choosing “public by default” APIs | After prod incident only (too late as the *only* pass) |

**When not:** 20-page templates that nobody reads — prefer one diagram + a table.

---

## 3. Working

### Trust boundaries (this blueprint)

| Boundary | What’s trusted |
|----------|----------------|
| Browser / mobile | **Nothing** — UI is not the security boundary ([FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md)) |
| Hono `/v1` | Validates input, authenticates, authorizes |
| DB adapters | Parameterized queries; optional RLS as defense-in-depth ([SEC-02](SEC-02-authn-authz.md)) |
| CI / registry | Digests + secrets scoping ([CI-04](../06-cicd/CI-04-environments-secrets.md), [CI-08](../06-cicd/CI-08-supply-chain.md)) |

### STRIDE cheat sheet (feature-sized)

| Letter | Meaning | Marketplace example |
|--------|---------|---------------------|
| **S** Spoofing | Pretend to be someone else | Steal session / forge JWT |
| **T** Tampering | Change data in transit or at rest | Edit listing price in request body for another seller’s id |
| **R** Repudiation | Deny an action happened | No audit of “who deleted listing” |
| **I** Information disclosure | See data you shouldn’t | IDOR: `GET /v1/orders/:id` without ownership check |
| **D** Denial of service | Exhaust capacity | Unbounded search / upload ([BE-10](../02-backend-hono-bun/BE-10-file-uploads.md), [BE-11](../02-backend-hono-bun/BE-11-rate-limits-idempotency.md)) |
| **E** Elevation of privilege | Become admin / other tenant | `role=admin` accepted from client JSON |

### 30-minute recipe

```text
1. Name the feature (e.g. “seller updates listing price”)
2. Sketch actors + data flow (Mermaid above)
3. For each arrow that crosses a boundary, ask STRIDE
4. Write 3–7 concrete threats
5. Map each to a control: enforce now / ticket / accept risk
6. File ADR or ticket only if a control changes architecture
```

### Example: `PATCH /v1/listings/:id`

| Threat | Control |
|--------|---------|
| Spoofing | Session/JWT verify middleware ([BE-06](../02-backend-hono-bun/BE-06-auth-session-jwt.md)) |
| Tampering / IDOR | Authz: listing.sellerId === user.id (app + optional RLS) |
| Disclosure | 404 (not 403) for other sellers’ private drafts — product choice, document it |
| DoS | Rate limit + Zod body size |
| Elevation | Ignore client-supplied `sellerId` / `role` |

### Worst vs best

```text
❌ “We’ll secure it after MVP” with payments already on
✅ STRIDE table in the PR description for risky slices
❌ Threat model the whole marketplace in week one
✅ One feature per pass; reuse patterns
❌ Controls that live only in React
✅ Controls at Hono (+ DB) with UI as UX only
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Model never updated after design change | Re-run STRIDE when trust boundaries move |
| Endless catalog of theoretical threats | Cap at actionable items this sprint |
| Confusing authn with authz | Separate columns ([SEC-02](SEC-02-authn-authz.md)) |
| No link to OWASP classes | Tag threats with OWASP ids ([SEC-04](SEC-04-owasp-hono-next.md)) |

### Test seams

- Abuse cases as tests: “user A cannot PATCH user B’s listing.”
- Contract tests for 401/403/404 shapes ([BE-05](../02-backend-hono-bun/BE-05-error-model.md)).
- Checklist in PR template: “STRIDE done? Y/N + link.”

### Ops signals

- Spike in 401/403 on a route → authz bug or attack probe.
- New public route without review → insecure design smell.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Lite STRIDE on money/PII/admin/upload features |
| Culture | Security is a design activity, not only a scanner |
| Compliance | Threat notes feed risk acceptance ([SEC-12](README.md) later) |

**ADR triggers:** introducing a new trust boundary (BFF, third-party webhook, admin API) · accepting a known threat without a control.

**Automate:** PR checklist; secret scanning; dependency audit — they **complement** modeling, they don’t replace it.

**Executive one-liner:** “We sketch who can hurt a feature before we ship it — scanners catch leftovers.”

---

## Exercises

1. **Dummy:** Name the six STRIDE letters and one marketplace example for **I**.
2. **Working:** STRIDE table for `POST /v1/orders` (buyer creates order).
3. **CTO memo:** When is a formal workshop required vs a PR table — five lines.

## Related

- [SEC-02 Authn/authz](SEC-02-authn-authz.md) · [SEC-03 Secrets](SEC-03-secrets.md) · [SEC-04 OWASP](SEC-04-owasp-hono-next.md)
- [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) · [security-observability](../../tech-space/security-observability.md)
