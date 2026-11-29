# PD-02 — ADRs that stick

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | ADR template · `Docs/tech-space/decisions/` · status lifecycle |
| Prereqs | [PD-01](PD-01-tech-spec.md) · [SA-14](../01-system-architecture/SA-14-capstone-c4-adr.md) |
| Related Docs | [`../../tech-space/decisions/README.md`](../../tech-space/decisions/README.md) · [0001](../../tech-space/decisions/0001-monorepo-tooling.md) · [0002](../../tech-space/decisions/0002-database-adapters.md) · [0003](../../tech-space/decisions/0003-package-scope-and-boundaries.md) |

## Learning outcomes

- Write an **Architecture Decision Record** that captures context, decision, alternatives, consequences.
- Use this repo’s **decision folder** and status lifecycle (Proposed → Accepted → …).
- Know **when an ADR is required** vs when a PR note is enough.
- Keep ADRs **short and findable** so future you doesn’t reverse them by accident.

---

## 1. Dummy

An ADR is a **sticky decision** written down so the team doesn’t re-argue it from scratch every quarter.

```mermaid
flowchart LR
  Context --> Decision
  Decision --> Consequences
  Alternatives --> Decision
```

**Why it exists:** architecture without memory becomes fashion.

---

## 2. When to use / when not

| Write an ADR when | Skip when |
|-------------------|-----------|
| Tooling/stack defaults (pnpm, Turbo, DB ports) | Variable rename |
| Boundaries: package import rules, BFF vs direct API | Routine dependency bump |
| Security/privacy posture changes | Bug fix with no design change |
| “We will not do X until Y” (deferral) | Temporary spike flagged as disposable |

**When not:** turning every ticket into an ADR — reserve for decisions with long half-life.

---

## 3. Working

### This blueprint’s home

| Path | Role |
|------|------|
| [`Docs/tech-space/decisions/`](../../tech-space/decisions/README.md) | Canonical ADRs for the product |
| Course lessons | Teach *how*; point here for *what we chose* |

Existing: [0001 monorepo tooling](../../tech-space/decisions/0001-monorepo-tooling.md) · [0002 DB adapters](../../tech-space/decisions/0002-database-adapters.md) · [0003 package scope](../../tech-space/decisions/0003-package-scope-and-boundaries.md).

### Template (repo standard)

```markdown
# NNNN — Title
Status: Proposed | Accepted | Rejected | Deprecated | Superseded by NNNN
Date:

## Context
## Decision
## Alternatives considered
## Consequences
## Needs verification
```

### Lifecycle

```text
Proposed → Accepted
        → Rejected
Accepted → Deprecated / Superseded (never silent rewrite of history)
```

Amend by **new ADR** or clear supersession — don’t quietly edit Accepted decisions into a different meaning.

### Good vs weak decision text

| Weak | Strong |
|------|--------|
| “Use Postgres” | “Managed Postgres in staging/prod; libSQL for local teaching; ports in application ([0002](../../tech-space/decisions/0002-database-adapters.md))” |
| “Be secure” | “UI is not the authz boundary; Hono enforces ownership ([SEC-02](../07-security/SEC-02-authn-authz.md))” |

### Spec vs ADR vs RFC

| Artifact | Job |
|----------|-----|
| [Tech spec](PD-01-tech-spec.md) | Build *this feature* |
| **ADR** | Record *lasting choice* |
| [RFC](PD-03-rfcs.md) | Socialize *proposal* for review |

A spec may **reference** an ADR; an RFC may **become** an ADR when accepted.

### Worst vs best

```text
❌ ADR as 10-page essay nobody reads
✅ One screen: context, decision, alternatives table, consequences
❌ Accepted ADR contradicted by new code with no supersession
✅ PR links ADR; CI/docs guardrails where possible
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Orphan Proposed forever | Timebox; Accept, Reject, or close |
| Duplicate ADRs | Index in decisions README |
| “Needs verification” never checked | Owner + date; link issue |
| ADR in random Confluence only | Prefer git for this blueprint |

### Enforcement

Pair sticky decisions with **guards**: lint boundaries ([0003](../../tech-space/decisions/0003-package-scope-and-boundaries.md)), contract tests ([QA-04](../09-quality-testing/QA-04-contract-tests.md)), architecture rules.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Culture | Challenge decisions with new ADRs — not hallway vetoes |
| Onboarding | Read decisions/ before inventing stack |
| Board | ADRs are eng memory; exec memos are separate ([PD-09](README.md)) |

**ADR triggers:** listed throughout course CTO sections — treat those as the backlog of decisions to write.

**Automate:** optional bot reminding “new framework import without ADR.”

**Narrative:** “We decide in writing so we can change deliberately.”

---

## Exercises

1. **Dummy:** List the five status values in the lifecycle.
2. **Working:** Draft Context + Decision + one alternative for “Next BFF vs direct Hono for web auth cookies.”
3. **CTO memo:** How you’ll prevent Accepted ADRs from rotting — five lines.

## Related

- [PD-01 Tech spec](PD-01-tech-spec.md) · [PD-03 RFCs](PD-03-rfcs.md) · [SA-14 Capstone](../01-system-architecture/SA-14-capstone-c4-adr.md)
- [`decisions/README`](../../tech-space/decisions/README.md)
