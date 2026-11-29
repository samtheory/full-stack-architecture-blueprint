# FD-10 — Personal learning system (spaced practice)

| Field | Value |
|-------|--------|
| Category | 00-foundations |
| Status | `complete` |
| Stack | Spaced practice · TRACKS · Dummy→CTO · projects |
| Prereqs | [FD-07](FD-07-reading-codebases-graphify.md) |
| Related Docs | [`../TRACKS.md`](../TRACKS.md) · [`../LADDER.md`](../LADDER.md) · [`../PLAN.md`](../PLAN.md) · [SS-04 Mentoring](../11-soft-skills-leadership/SS-04-mentoring.md) |

## Learning outcomes

- Study this course with **spaced practice**, not binge reading.
- Use **TRACKS + ladder** (Dummy → exercises → next) as a system.
- Close the loop: lesson → tiny build → teach/note.
- Protect deep work time for learning and shipping.

---

## 1. Dummy

You don’t become an architect by highlighting Markdown once — you **revisit and apply**.

```mermaid
flowchart LR
  Read[Dummy section] --> Do[Exercises]
  Do --> Build[Walkthrough slice]
  Build --> Revisit[Spaced revisit]
  Revisit --> Teach[Explain / mentor]
```

**Why it exists:** career growth is a system, not a weekend PDF.

---

## 2. When to use / when not

| Use a learning system when | Don’t over-systematize when |
|----------------------------|-----------------------------|
| Multi-month course / new stack | One-line bug fix |
| Interview / CTO track goals | Burnout — rest is part of the system |

---

## 3. Working

### Loop for this repo

```text
1. Pick track item ([TRACKS](../TRACKS.md))
2. Read Dummy → do exercises same day
3. Touch code or write a 5-line ADR note
4. Schedule revisit in 2–7–21 days (calendar)
5. Optional: explain to a peer ([SS-04](../11-soft-skills-leadership/SS-04-mentoring.md))
```

### Ladder discipline ([LADDER](../LADDER.md))

| Level | You must produce |
|-------|------------------|
| Dummy | One sentence + diagram understanding |
| Working | Exercise answers |
| Rich | Failure mode you can name |
| CTO | Half-page memo when asked |

### Anti-binge rules

```text
❌ 10 lessons in one night, zero exercises
✅ 1–2 lessons + exercises + one apply
```

### Worst vs best

```text
❌ Passive progress = files opened
✅ Progress = exercises + shipped slice + revisited note
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Passive without build | Pair with walkthrough step |
| Endless notes | Cap notes; prefer ADRs/exercises |
| Isolated learning | Study group / mentor contract |

---

## 5. Professional / CTO

Orgs that learn faster win — budget learning like enable bets ([CTO-02](../12-cto-executive/CTO-02-tech-strategy.md)). Your system is also how you onboard others.

---

## Exercises

1. **Dummy:** What is spaced practice in one sentence?
2. **Working:** Schedule revisits for FD-02 and FD-06 on your calendar.
3. **CTO memo:** How you’ll protect 3 hours/week learning for a 5-person eng team.

## Related

- [TRACKS](../TRACKS.md) · [LADDER](../LADDER.md) · [FD-07 Graphify](FD-07-reading-codebases-graphify.md) · [FD-09 Docs](FD-09-docs-as-product.md)
