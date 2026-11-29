# SS-07 — Facilitating design reviews

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | RFC facilitation · timebox · decisions · PD-03 |
| Prereqs | [PD-03](../10-product-delivery/PD-03-rfcs.md) · [SS-02](SS-02-diagrams-persuade.md) · [SS-06](SS-06-saying-no.md) |
| Related Docs | [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md) · [SS-05 Conflict](SS-05-conflict.md) |

## Learning outcomes

- Facilitate a design review so it **ends with a decision**, not endless debate.
- Timebox sections; park tangents.
- Separate clarifying questions from objections.
- Capture outcomes in RFC/ADR follow-ups ([PD-03](../10-product-delivery/PD-03-rfcs.md)).

---

## 1. Dummy

```mermaid
flowchart LR
  Prefread[Pre-read RFC] --> Meet[Facilitated review]
  Meet --> Decide[Decide / ADR]
  Meet --> Park[Parking lot]
```

**Why it exists:** unfacilitated reviews become status theater or flame wars.

---

## 2. When to use / when not

| Formal review | Skip meeting |
|---------------|--------------|
| Cross-team boundary change | Typo in RFC |
| New trust/payment edge | Already decided ADR |

---

## 3. Working — agenda (45 min)

| Min | Segment |
|-----|---------|
| 0–5 | Goal + decision needed |
| 5–15 | Author walkthrough (diagram) |
| 15–30 | Clarifying Qs |
| 30–40 | Objections / alternatives |
| 40–45 | Decision + owners + ADR |

### Facilitator moves

```text
✅ “Is this clarifying or an objection?”
✅ “Park — open ticket”
❌ Let loudest voice dominate
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| No pre-read | Reschedule |
| Re-litigate forever | Decision log + review date |
| Silent dissent | Round-robin last word |

---

## 5. Professional / CTO

Facilitation is **leverage**. Train tech leads; measure decision latency. Pair with psych safety ([SS-10](SS-10-psych-safety.md)).

**ADR triggers:** mandatory RFC for class of changes.

---

## Exercises

1. **Dummy:** Difference between clarifying Q and objection.
2. **Working:** Agenda for “add Capacitor auth” review.
3. **CTO memo:** When the facilitator should force a decision.

## Related

- [PD-03 RFCs](../10-product-delivery/PD-03-rfcs.md) · [SS-02 Diagrams](SS-02-diagrams-persuade.md)
