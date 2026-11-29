# FD-09 — Documentation as a product (ADRs lite)

| Field | Value |
|-------|--------|
| Category | 00-foundations |
| Status | `complete` |
| Stack | README · ADR lite · runbooks · audience |
| Prereqs | [FD-07](FD-07-reading-codebases-graphify.md) |
| Related Docs | [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md) · [`../../tech-space/decisions/`](../../tech-space/decisions/README.md) · [PD-01 Specs](../10-product-delivery/PD-01-tech-spec.md) |

## Learning outcomes

- Treat docs as a **product** with users (future you, new hires, reviewers).
- Choose the right artifact: README vs ADR vs spec vs runbook.
- Write **short, findable, owned** docs — not wiki graveyards.
- Link sticky decisions into `tech-space/decisions/` early.

---

## 1. Dummy

If it isn’t written, it isn’t a decision — it’s a rumor.

```mermaid
flowchart LR
  Change[Change] --> Need{Need memory?}
  Need -->|sticky| ADR[ADR]
  Need -->|how to build| Spec[Tech spec]
  Need -->|how to run| Runbook[Runbook]
  Need -->|where to start| README
```

**Why it exists:** oral culture doesn’t survive vacations or hiring.

---

## 2. When to use / when not

| Write when | Skip when |
|------------|-----------|
| Decision will be re-argued | Trivial rename |
| Onboarding pain repeats | Personal scratch notes |
| Incident needs a path | Duplicate of an existing ADR |

---

## 3. Working

### Artifact cheat sheet

| Artifact | Job |
|----------|-----|
| README | Entry + links |
| ADR | Sticky choice ([PD-02](../10-product-delivery/PD-02-adrs.md)) |
| Spec | Feature build contract ([PD-01](../10-product-delivery/PD-01-tech-spec.md)) |
| Runbook | Operate / restore |
| Course lesson | Teach (this folder) |

### ADR lite (minimum)

```markdown
# NNNN — Title
Status: Proposed
## Context
## Decision
## Consequences
```

Repo home: [`decisions/`](../../tech-space/decisions/README.md).

### Worst vs best

```text
❌ 40-page stale Confluence
✅ One ADR + links from README / .brain
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Docs drift from code | Update in same PR; graphify |
| No owner | Name owner in header |
| Wrong audience | BLUF for exec; depth in appendix ([SS-01](../11-soft-skills-leadership/SS-01-written-comms.md)) |

---

## 5. Professional / CTO

Docs are **operational leverage**. Budget time like features; measure onboarding time and repeated questions.

---

## Exercises

1. **Dummy:** ADR vs README — one sentence each.
2. **Working:** Draft Context+Decision for “PaaS over K8s year-1.”
3. **CTO memo:** Doc types you’ll require before production.

## Related

- [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md) · [FD-07 Graphify](FD-07-reading-codebases-graphify.md) · [FD-10 Learning](FD-10-personal-learning.md)
