# SS-02 — Diagrams that persuade

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | C4 · Mermaid · one-job diagrams · audience fit |
| Prereqs | [SS-01](SS-01-written-comms.md) · [SA-03](../01-system-architecture/SA-03-c4.md) · [PD-03](../10-product-delivery/PD-03-rfcs.md) |
| Related Docs | [SA-03 C4](../01-system-architecture/SA-03-c4.md) · [design-doc-mermaid skill](../../../.cursor/skills/software-architect/SKILL.md) |

## Learning outcomes

- Pick **one job** per diagram (context, containers, sequence).
- Match diagram type to audience (CEO vs eng).
- Prefer C4 levels and Mermaid in-repo over slide spaghetti.
- Use diagrams to decide — not decorate.

---

## 1. Dummy

```mermaid
flowchart LR
  Audience[Who?] --> Job[One question]
  Job --> Diagram[Right diagram]
  Diagram --> Decision[Decision]
```

**Why it exists:** pretty boxes without a question waste the room.

---

## 2. When to use / when not

| Diagram | Skip |
|---------|------|
| Disagreement on boundaries | Already agreed; prose enough |
| Onboarding system shape | Decorating a status email |

---

## 3. Working

| Audience | Prefer |
|----------|--------|
| CEO / board | C4 context + money path |
| Eng design review | Containers + sequence |
| Incident | Timeline + dependency |

### Rules

```text
✅ Label trust boundaries · real package names
❌ 40 boxes, unread fonts, no legend
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Wrong level | Zoom out (context) or in (sequence) |
| Fiction boxes | Align to monorepo apps/packages |
| Debate aesthetics | Facilitation ([SS-07](SS-07-design-reviews.md)) |

---

## 5. Professional / CTO

Diagrams are **decision instruments**. Archive the version that won in the ADR.

**ADR triggers:** standard diagram set for RFCs.

---

## Exercises

1. **Dummy:** One question a context diagram answers.
2. **Working:** Sketch C4 L2 for this marketplace monorepo.
3. **CTO memo:** When you’d ban a diagram from a board pack.

## Related

- [SS-07 Design reviews](SS-07-design-reviews.md) · [SA-03 C4](../01-system-architecture/SA-03-c4.md)
