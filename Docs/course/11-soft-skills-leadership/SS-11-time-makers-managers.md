# SS-11 — Time management for makers / managers

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Maker time · manager time · focus blocks · meeting hygiene |
| Prereqs | [SS-01](SS-01-written-comms.md) · [SS-04](SS-04-mentoring.md) · [PD-09](../10-product-delivery/PD-09-stakeholder-updates.md) |
| Related Docs | [FD-10 Learning](../00-foundations/FD-10-personal-learning.md) · [CTO-01 Owns](../12-cto-executive/CTO-01-cto-owns.md) |

## Learning outcomes

- Protect **maker time** (deep work) vs **manager time** (interrupts OK).
- Batch meetings and async updates.
- Design a week that still ships architecture and mentoring.
- Avoid calendar as status symbol.

---

## 1. Dummy

```text
Maker: long contiguous blocks · Manager: many short context switches
Architects often need both — schedule intentionally.
```

```mermaid
flowchart LR
  Week[Week] --> Deep[Deep blocks]
  Week --> Meet[Meeting clusters]
  Week --> Async[Async updates]
```

**Why it exists:** random meetings destroy design quality.

---

## 2. When to use / when not

| Protect deep blocks | Interrupt OK |
|---------------------|--------------|
| Specs, ADRs, hard debugging | Live incidents |
| Course/doc writing | True 1:1 mentoring slots |

---

## 3. Working — tactics

| Tactic | Practice |
|--------|----------|
| Meeting batch | 2–3 afternoons |
| No-meeting mornings | Default for makers |
| Async status | [PD-09](../10-product-delivery/PD-09-stakeholder-updates.md) templates |
| Office hours | Replace ad-hoc pings |

### Worst vs best

```text
❌ 30-min meetings scattered all day
✅ Deep mornings · clustered reviews · written defaults
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Always-on Slack | SLAs for response |
| Calendar tetris ego | Decline without agenda |
| No learning time | [FD-10](../00-foundations/FD-10-personal-learning.md) block |

---

## 5. Professional / CTO

Time policy is **culture**. Model it; don’t praise midnight heroics. Manager-heavy weeks need explicit trade-offs on IC output.

**ADR triggers:** org-wide no-meeting day.

---

## Exercises

1. **Dummy:** One maker vs one manager hour example.
2. **Working:** Sketch your ideal architect week.
3. **CTO memo:** How you’d protect maker time at 15 eng.

## Related

- [SS-12 Teaching](SS-12-personal-brand-teaching.md) · [SS-04 Mentoring](SS-04-mentoring.md)
