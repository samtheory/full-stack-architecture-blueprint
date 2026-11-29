# SEC-12 — CTO: risk acceptance & compliance narrative

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | Residual risk · owners · board language · controls vs theater |
| Prereqs | [SEC-11](SEC-11-breach-checklist.md) · [SEC-10](SEC-10-security-reviews.md) · [CTO-08](../12-cto-executive/CTO-08-risk-compliance.md) |
| Related Docs | [CTO-09 Board](../12-cto-executive/CTO-09-board-ceo.md) · [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) |

## Learning outcomes

- Write a **risk acceptance** that names risk, control, residual, owner, review date.
- Speak compliance as **evidence of control**, not logo collection.
- Trade security spend against product risk explicitly.
- Avoid security theater that burns eng time without reducing blast radius.

---

## 1. Dummy

```text
We accept residual risk X because controls Y reduce likelihood/impact to Z,
owned by ROLE, reviewed DATE — or we fund mitigation instead.
```

```mermaid
flowchart LR
  Risk[Identified risk] --> Control[Controls]
  Control --> Residual[Residual]
  Residual --> Accept[Accept + owner] 
  Residual --> Mitigate[Fund mitigation]
```

**Why it exists:** perfect security doesn’t ship; unmanaged risk also doesn’t.

---

## 2. When to use / when not

| Formal acceptance | Informal / skip |
|-------------------|-----------------|
| Prod auth/payment gaps | Tiny internal tool |
| Board/investor questions | Already mitigated to negligible |
| Regulator / enterprise customer asks | Speculative blog threats |

---

## 3. Working — template

| Field | Example |
|-------|---------|
| Risk | Cross-tenant IDOR on listings API |
| Likelihood / impact | Med / High |
| Controls | Authz tests, code review checklist |
| Residual | Unknown report query paths |
| Decision | Accept until RLS ADR funded Q2 |
| Owner | CTO + eng lead |
| Review | 90 days |

### Narrative for board (one paragraph)

```text
What we protect → top risks → controls in place → residual → next investment
```

### Worst vs best

```text
❌ “We’re secure” with no evidence
✅ Named risks, owners, review cadence, links to SEC lessons / ADRs
```

---

## 4. Rich

| Theater | Substance |
|---------|-----------|
| Annual PDF policy unread | PR checklist + tests that fail closed |
| Tool logos on slide | Alert that pages a human ([OBS](../08-observability/README.md)) |
| Infinite CVE chase | Reachability + criticals first ([SEC-07](SEC-07-supply-chain-deps.md)) |

---

## 5. Professional / CTO

Risk acceptance is a **leadership product**. You own clarity: what we won’t fund yet, and why. Pair with [CTO-08](../12-cto-executive/CTO-08-risk-compliance.md) and marketplace capstone [CTO-12](../12-cto-executive/CTO-12-capstone-marketplace.md).

**ADR triggers:** accepting residual prod risk; compliance framework choice (SOC2 path).

---

## Exercises

1. **Dummy:** Fill the template for “no RLS yet.”
2. **Working:** One-paragraph board narrative for this monorepo’s year-1 security.
3. **CTO memo:** What you refuse to accept even under deadline pressure.

## Related

- [SEC-11 Breach](SEC-11-breach-checklist.md) · [CTO-08](../12-cto-executive/CTO-08-risk-compliance.md) · [SEC-10 Reviews](SEC-10-security-reviews.md)
