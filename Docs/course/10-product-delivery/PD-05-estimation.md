# PD-05 — Estimation & uncertainty

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Ranges · confidence · unknowns · slices · commitments |
| Prereqs | [PD-01](PD-01-tech-spec.md) · [QA-01](../09-quality-testing/QA-01-testing-pyramid.md) helpful |
| Related Docs | [PD-04 Slices](README.md) · [PD-06 Roadmaps](README.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) |

## Learning outcomes

- Estimate with **ranges and confidence**, not fake precision.
- Separate **effort**, **calendar time**, and **commitment**.
- Surface **unknowns** from the tech spec as first-class risks.
- Use slices to turn uncertainty into **learning milestones**.

---

## 1. Dummy

An estimate is a **forecast under uncertainty** — not a promise tattooed on a roadmap slide.

```mermaid
flowchart LR
  Spec[Tech spec] --> Unknowns[Open questions]
  Unknowns --> Range[Effort range]
  Range --> Slices[Vertical slices]
  Slices --> Learn[Re-estimate]
```

**Why it exists:** underestimation theater destroys trust; honest ranges enable trade-offs.

---

## 2. When to use / when not

| Estimate when | Avoid heavy process when |
|---------------|--------------------------|
| Planning a milestone or external commitment | Trivial chore (< half day) |
| Comparing options (build A vs B) | Spike labeled time-boxed discovery |
| Staffing / sequencing conversations | Blaming individuals for system uncertainty |

**When not:** forcing story-point rituals that don’t change decisions.

---

## 3. Working

### Three numbers people confuse

| Term | Meaning |
|------|---------|
| **Effort** | Eng-hours/days of work |
| **Duration** | Calendar span (includes waits, review, freeze) |
| **Commitment** | What you promise stakeholders (usually ≤ optimistic duration) |

Lead time in DORA includes waits ([CI-09](../06-cicd/CI-09-dora-metrics.md)) — don’t estimate “coding only” then wonder why calendar slips.

### Range + confidence

```text
Checkout v1 API + web:
  Effort: 8–14 eng-days (confidence medium)
  Calendar: ~3 weeks with 2 people (includes review + staging)
  Commitment: demoable slice in 2 weeks; full polish may slip to week 3
```

| Confidence | When |
|------------|------|
| High | Done similar work; few open questions |
| Medium | Known stack; some integration risk |
| Low | New vendor, unclear requirements — sell a spike first |

### Unknowns checklist (from spec)

| Unknown | Response |
|---------|----------|
| API shape with mobile | Spike + [contract](../09-quality-testing/QA-04-contract-tests.md) fixture |
| Migration on live data | Expand/contract plan ([DB-05](../04-data-stores/DB-05-migrations.md)) |
| Auth edge cases | STRIDE + tests ([SEC-01](../07-security/SEC-01-threat-modeling.md)) |
| Perf at peak | Load budget ([QA-08](../09-quality-testing/QA-08-load-soak.md)) |

If unknowns dominate, estimate the **spike**, not the fantasy end state.

### Slicing to reduce risk

```text
Slice 1: POST/GET listings happy path (fake auth) — learn contracts
Slice 2: Authz + ownership — learn IDOR surface
Slice 3: Web form + BFF — learn UX/CSRF
Each slice: re-estimate remaining
```

Vertical slices beat horizontal “all DB then all UI” for feedback ([PD-04](README.md)).

### Worst vs best

```text
❌ “Two days” with 10 open questions
✅ “Spike 2 days; then 1–2 weeks ±” 
❌ Commitment = optimistic coding estimate
✅ Commitment includes review, QA, rollout
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Padding hidden as “agile” | Explicit contingency labeled |
| Comparing velocities across teams | Don’t — local forecasts only |
| Estimate as performance review | Separate coaching from forecasts |
| Scope grows, estimate frozen | Change request → new range |

### Communication

Prefer: “Here’s what would make this a 2-week vs 4-week outcome” over a single integer.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Culture | Reward early bad-news on estimates |
| Planning | Roadmaps show intent; commitments are fewer ([PD-06](README.md)) |
| Exec | Offer options (scope vs date), not a single hostage number |

**ADR triggers:** none usually — process ADRs only if estimation method becomes org standard.

**Automate:** track forecast vs actual on a few milestones for calibration — not individual scorecards.

**Narrative:** “We commit to ranges we can defend; we buy spikes when we can’t.”

---

## Exercises

1. **Dummy:** Effort vs duration vs commitment — one line each.
2. **Working:** Give a range + confidence + top unknown for “add listing images upload.”
3. **CTO memo:** How you’ll handle a sales-driven fixed date with unclear scope.

## Related

- [PD-01 Tech spec](PD-01-tech-spec.md) · [PD-03 RFCs](PD-03-rfcs.md) · [PD-07 Incidents](PD-07-incident-command.md)
- [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [QA-01 Pyramid](../09-quality-testing/QA-01-testing-pyramid.md)
