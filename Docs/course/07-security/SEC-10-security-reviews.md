# SEC-10 — Security reviews in PR / ADR

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | PR checklist · ADR security section · STRIDE lite · OWASP map |
| Prereqs | [SEC-01](SEC-01-threat-modeling.md) · [SEC-04](SEC-04-owasp-hono-next.md) · [PD-02](../10-product-delivery/PD-02-adrs.md) |
| Related Docs | [SA-11 Fitness](../01-system-architecture/SA-11-evolutionary-fitness.md) · [CI-02](../06-cicd/CI-02-lint-type-test.md) |

## Learning outcomes

- Run a **lightweight security review** on risky PRs without blocking every typo fix.
- Put security consequences in **ADRs** when boundaries or trust change.
- Use checklists tied to this stack (authz, injection, secrets, tenancy).
- Know when to escalate to a deeper threat model.

---

## 1. Dummy

```mermaid
flowchart LR
  PR[PR] --> Risk{Touches auth/data/edge?}
  Risk -->|no| Normal[Normal review]
  Risk -->|yes| Sec[Security checklist]
  Sec --> Merge[Merge or change]
```

**Why it exists:** most bugs ship through “small” PRs that touch trust boundaries.

---

## 2. When to use / when not

| Trigger security review | Skip heavy review |
|-------------------------|-------------------|
| Auth, payments, webhooks, admin | Docs-only / CSS |
| New external integration | Renaming a symbol |
| Schema with PII / tenant keys | Test fixture wording |
| New public route | Internal comment |

---

## 3. Working — PR checklist (blueprint)

```text
[ ] Authz: who can call this? cross-tenant test?
[ ] Input: Zod at edge? parameterized SQL?
[ ] Secrets: no keys in code/logs?
[ ] Cookies/CORS/CSRF story still holds?
[ ] Dependencies: new package justified?
[ ] Observability: no PII in new logs?
```

### ADR security stub

```markdown
## Security consequences
- Trust boundary changed: …
- Controls: …
- Residual risk accepted by: …
```

### Worst vs best

```text
❌ “LGTM looks secure”
✅ Checklist + link to SEC-01/04 for non-trivial edges
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Review fatigue | Risk-based triggers only |
| Checklist theater | Automate what you can (lint, tests) |
| Security only at end | ADR at design time for big changes |

---

## 5. Professional / CTO

Security review is a **quality gate**, not a police force. Measure: % of high-risk PRs with checklist; time-to-fix for authz bugs. Pair with fitness functions ([SA-11](../01-system-architecture/SA-11-evolutionary-fitness.md)).

**ADR triggers:** new trust boundary; accepting residual risk ([SEC-12](SEC-12-cto-risk-acceptance.md)).

---

## Exercises

1. **Dummy:** Name 3 PR types that need the checklist.
2. **Working:** Fill the checklist for a new webhook route.
3. **CTO memo:** How you’d staff security review at 3 vs 15 engineers.

## Related

- [SEC-11 Breach](SEC-11-breach-checklist.md) · [SEC-09 Privacy](SEC-09-privacy-basics.md) · [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md)
