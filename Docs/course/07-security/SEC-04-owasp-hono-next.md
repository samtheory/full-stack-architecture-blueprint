# SEC-04 — OWASP Top 10 mapped to Hono / Next

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | OWASP Top 10 · Hono `/v1` · Next.js · Postgres adapters · GHA |
| Prereqs | [SEC-01](SEC-01-threat-modeling.md) · [SEC-02](SEC-02-authn-authz.md) · [SEC-03](SEC-03-secrets.md) · [BE-04](../02-backend-hono-bun/BE-04-zod-validation.md) |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [CI-08 Supply chain](../06-cicd/CI-08-supply-chain.md) · [BE-06 Auth](../02-backend-hono-bun/BE-06-auth-session-jwt.md) |

## Learning outcomes

- Map each **OWASP Top 10** class to a concrete control in this monorepo.
- Prioritize **Broken Access Control**, **Injection**, and **Authn failures** for a marketplace API.
- Know which risks are owned by **Hono**, **Next**, **DB**, vs **CI**.
- Use the map in PRs and ADRs instead of vague “be secure” commentary.

---

## 1. Dummy

OWASP Top 10 is a **priority list of common ways apps get hurt** — not a compliance certificate.

```mermaid
flowchart TB
  OWASP[OWASP class] --> Control[Control in our stack]
  Control --> Hono[Hono middleware / use case]
  Control --> Next[Next headers / BFF]
  Control --> DB[Parameterized SQL / RLS]
  Control --> CI[Lockfile / audit / secrets]
```

**Why it exists:** shared vocabulary for reviews — “this is A01 IDOR” beats “feels risky.”

---

## 2. When to use / when not

| Use the map when | Don’t weaponize when |
|------------------|----------------------|
| Designing `/v1` routes and Next auth UX | Blocking every PR on theoretical SSRF with no URL fetch |
| Security review / ADR for a new integration | Treating Top 10 as the *only* threats (STRIDE still matters) |
| Onboarding engineers to this stack | Memorizing numbers without controls |

**When not:** printing the list in a slide deck with zero repo-specific rows.

---

## 3. Working

### Stack map (A01–A10)

Numbers follow **OWASP Top 10:2021** (revisit when the industry list updates — classes endure).

| ID | Class | This blueprint — primary controls |
|----|-------|-----------------------------------|
| **A01** | Broken Access Control | Object-level authz + fail closed ([SEC-02](SEC-02-authn-authz.md)); optional RLS; no client-trusted roles |
| **A02** | Cryptographic Failures | TLS at edge; secrets not in git ([SEC-03](SEC-03-secrets.md)); HttpOnly cookies; vetted JWT libs |
| **A03** | Injection | Zod at edge ([BE-04](../02-backend-hono-bun/BE-04-zod-validation.md)); **parameterized SQL only**; no shelling user input |
| **A04** | Insecure Design | STRIDE before risky features ([SEC-01](SEC-01-threat-modeling.md)); deploy≠release ([CI-06](../06-cicd/CI-06-release-strategies.md)) |
| **A05** | Security Misconfiguration | Tight CORS; security headers; no debug routes in prod; least-privilege CI ([CI-08](../06-cicd/CI-08-supply-chain.md)) |
| **A06** | Vulnerable Components | Lockfile + `pnpm audit` / Dependabot; pin Actions ([CI-08](../06-cicd/CI-08-supply-chain.md)) |
| **A07** | Identification & Auth Failures | Session/JWT hardening ([SEC-02](SEC-02-authn-authz.md), [BE-06](../02-backend-hono-bun/BE-06-auth-session-jwt.md)); rate-limit login ([BE-11](../02-backend-hono-bun/BE-11-rate-limits-idempotency.md)) |
| **A08** | Software & Data Integrity | Immutable digests; signing/provenance when required ([CI-03](../06-cicd/CI-03-build-artifacts.md), [CI-08](../06-cicd/CI-08-supply-chain.md)); don’t trust unsigned webhooks |
| **A09** | Security Logging & Monitoring Failures | `requestId` + structured logs; alert on authz spikes; no secret logging — [OBS-01](../08-observability/OBS-01-logs-metrics-traces.md) · [OBS-02](../08-observability/OBS-02-structured-logging.md) |
| **A10** | SSRF | Don’t fetch attacker URLs by default; allowlist outbound hosts for webhooks/previews; block link-local metadata IPs |

### Hono-focused defaults

```text
createApp(deps):
  - requestId middleware
  - security headers
  - Zod validate params/query/body
  - authn middleware on protected routes
  - authz in use cases (ownership)
  - centralized errors (no stack traces to clients)
```

### Next-focused defaults

| Risk | Control |
|------|---------|
| XSS | React escaping by default; careful `dangerouslySetInnerHTML`; CSP where feasible |
| CSRF | SameSite cookies + BFF same-origin mutations ([FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md)) |
| Secret leak to browser | Ban server secrets in `NEXT_PUBLIC_*` ([SEC-03](SEC-03-secrets.md)) |
| Open redirect | Allowlist post-login redirect paths |
| RSC/data exposure | Don’t pass privileged objects to client components |

### Marketplace priority order (year-1)

```text
1. A01 Access control (IDOR on listings/orders)
2. A03 Injection (SQL)
3. A07 Authn failures (session/JWT)
4. A02 / A03 secrets & crypto hygiene
5. A06 / A08 supply chain
6. A05 config, A10 SSRF as features appear
7. A09 monitoring — improve with observability wave
8. A04 design — continuous via STRIDE
```

Deeper XSS/CSRF lesson: [SEC-06](SEC-06-xss-csrf.md). SQL injection deep-dive: [SEC-05](SEC-05-sql-injection.md).

### Worst vs best

```text
❌ “We use Next so we’re safe from OWASP”
✅ Map each class to a named control owner
❌ Scanner green = done
✅ Scanner + authz tests + threat notes
❌ Fix A06 only (npm audit theater) while IDOR ships
✅ Access control tests first
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| OWASP checklist copied without owners | Column: eng owner + lesson link |
| Only frontend CSP while API open | Hono is the authority |
| Logging PII to “meet A09” | Redact; log codes + ids carefully |
| SSRF via image URL preview | Allowlist schemes/hosts; size/time limits ([BE-10](../02-backend-hono-bun/BE-10-file-uploads.md)) |

### Test seams

| Class | Test idea |
|-------|-----------|
| A01 | Cross-tenant PATCH denied |
| A03 | `'; OR 1=1` in search — safely parameterized |
| A07 | Expired JWT → 401 |
| A08 | Unsigned webhook rejected |
| A05 | `/debug` absent in prod build |

### Ops signals

- New CVE in lockfile → A06 ticket with severity SLA.
- Rise in 5xx after deploy → integrity/release review ([CI-09](../06-cicd/CI-09-dora-metrics.md) CFR).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Narrative | Top 10 is a **risk backlog language**, not a badge |
| Year-1 | Prove A01/A03/A07 with tests; secrets + lockfile hygiene |
| Procurement | Vendors asked how they handle A01/A07/A08 for our data |

**ADR triggers:** introducing HTML sanitization policy · mandatory CSP · outbound allowlist service · accepting a High CVE temporarily.

**Automate:** authz matrix CI; audit gate; secret scan; security headers smoke test.

**Board one-liner:** “We track the same failure classes attackers use — access control, injection, and identity — with tests in our pipeline.”

---

## Exercises

1. **Dummy:** Which OWASP class is IDOR on `GET /v1/orders/:id`?
2. **Working:** Fill controls for A03 and A07 on `POST /v1/auth/login` + listing search.
3. **CTO memo:** Rank the top three OWASP classes for a marketplace MVP and why.

## Related

- [SEC-01 Threat modeling](SEC-01-threat-modeling.md) · [SEC-02 Authn/authz](SEC-02-authn-authz.md) · [SEC-03 Secrets](SEC-03-secrets.md)
- [CI-08 Supply chain](../06-cicd/CI-08-supply-chain.md) · [BE-04 Zod](../02-backend-hono-bun/BE-04-zod-validation.md) · [FE-10 Auth UX](../03-frontend-react-next/FE-10-auth-ux-bff.md)

---

## Wave 7.1 exit

After SEC-01–SEC-04 you can: STRIDE a feature, separate authn/authz (with RLS sketch), manage secrets without baking them into artifacts, and map OWASP Top 10 onto Hono/Next/Postgres/CI.

**Next:** Phase 7.2 — Observability (`implement Phase 7 wave 7.2`) · remaining SEC-05+ in later security waves.
