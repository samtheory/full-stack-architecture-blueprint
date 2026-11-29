# SS-06 — Saying no / defer with data

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Trade-offs · capacity · error budgets · alternatives |
| Prereqs | [SS-01](SS-01-written-comms.md) · [PD-06](../10-product-delivery/PD-06-roadmaps-commitments.md) · [PD-10](../10-product-delivery/PD-10-cto-portfolio.md) |
| Related Docs | [OBS-05 Budgets](../08-observability/OBS-05-slos-error-budgets.md) · [SS-05 Conflict](SS-05-conflict.md) |

## Learning outcomes

- Say **no** or **not now** without burning relationships.
- Offer alternatives: defer, slim slice, kill criteria.
- Anchor on capacity, risk, and error budget — not vibes.
- Document the decision so it doesn’t reopen weekly.

---

## 1. Dummy

```text
No = not this / not now / not at this quality — + better option
```

```mermaid
flowchart LR
  Ask[Request] --> Data[Capacity / risk / budget]
  Data --> No[No / defer]
  No --> Alt[Alternative path]
```

**Why it exists:** infinite yes destroys the portfolio ([PD-10](../10-product-delivery/PD-10-cto-portfolio.md)).

---

## 2. When to use / when not

| Say no / defer | Don’t weaponize |
|----------------|-----------------|
| Error budget empty | Blocking learning spikes unfairly |
| No owner/capacity | Personal preference only |
| Security residual too high | Ego fights ([SS-05](SS-05-conflict.md)) |

---

## 3. Working — script

```text
1. Restate the goal (show you heard)
2. Constraint (capacity, SLO, compliance)
3. Decision (no / defer / slim)
4. Alternative + review date
5. Write it down (ADR / ticket)
```

### Worst vs best

```text
❌ “That’s stupid”
✅ “We can ship a read-only MVP in two weeks; full search ranks next quarter”
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Soft no that becomes yes | Written commitment change |
| No without alternative | Always offer a path |
| Political override | Escalate with [PD-09](../10-product-delivery/PD-09-stakeholder-updates.md) facts |

---

## 5. Professional / CTO

“No” is a **leadership product**. Track reopen rate; celebrate good deferrals. Board trusts selective focus.

**ADR triggers:** formal intake / demand management.

---

## Exercises

1. **Dummy:** Rewrite a harsh no into a defer-with-path.
2. **Working:** Script for “Kafka now” on year-1 monolith.
3. **CTO memo:** How you’d say no to the CEO once.

## Related

- [SS-07 Design reviews](SS-07-design-reviews.md) · [PD-06 Roadmaps](../10-product-delivery/PD-06-roadmaps-commitments.md)
