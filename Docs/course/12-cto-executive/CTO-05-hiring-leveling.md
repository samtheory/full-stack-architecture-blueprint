# CTO-05 — Hiring plan & leveling

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Headcount plan · levels · scorecards · mix · succession |
| Prereqs | [CTO-04](CTO-04-org-design.md) · [SS-09 Interviewing](../11-soft-skills-leadership/SS-09-interviewing.md) · [CTO-02](CTO-02-tech-strategy.md) |
| Related Docs | [SS-04 Mentoring](../11-soft-skills-leadership/SS-04-mentoring.md) · [SS-10 Psych safety](../11-soft-skills-leadership/SS-10-psych-safety.md) · [`../TRACKS.md`](../TRACKS.md) |

## Learning outcomes

- Build a **hiring plan** tied to portfolio bets and org shape — not vibes.
- Define **levels** (scope of impact) that interviewers and promo can share.
- Choose a **seniority mix** that can ship this modular monolith marketplace.
- Connect offers to **onboarding + mentoring** so hires become leverage.

---

## 1. Dummy

Staffing is strategy in people form: **who we add, at what altitude, in what order**.

```mermaid
flowchart LR
  Portfolio[Portfolio bets] --> Roles[Roles + levels]
  Roles --> Plan[Hiring plan]
  Plan --> Loop[Structured loops]
  Loop --> Onboard[Onboard + mentor]
```

**Why it exists:** wrong mix (all juniors or all principals) stalls delivery as surely as wrong architecture.

---

## 2. When to use / when not

| Plan headcount when | Pause hiring when |
|---------------------|-------------------|
| Clear bet with owner and capacity gap | Strategy/portfolio unclear |
| On-call/load exceeds safety | Culture/safety broken ([SS-10](../11-soft-skills-leadership/SS-10-psych-safety.md)) |
| Succession risk on a critical path | You can’t interview with a scorecard |

**When not:** hiring to impress a board deck without work for humans to do.

---

## 3. Working

### Leveling sketch (impact, not years)

| Level | Scope of impact | Marketplace signal |
|-------|-----------------|--------------------|
| **L3 / mid** | Ships slices inside clear specs | Owns a vertical slice with review |
| **L4 / senior** | Owns a domain area end-to-end | Listings/orders quality bar, mentors |
| **L5 / staff+** | Multi-team technical leverage | Contracts, platform golden paths, ADRs |
| **Eng manager** | People + delivery system | 1:1s, hiring, incident staffing — may still code early |

Titles vary by company — **define behaviors**, then map titles.

### Year-1 hiring order (example)

```text
1. Senior full-stack (API-leaning) — createApp, authz, tests
2. Senior / strong mid web (Next) — BFF/forms, contracts consumer
3. Mid to grow behind mentoring capacity
4. Only then: specialist (mobile, data) when bet is funded
Avoid: platform-only hire before second stream
```

Tied to [CTO-04](CTO-04-org-design.md) single-stream default.

### Headcount plan row

| Role | Level | Bet supported | Start | Success in 90 days |
|------|-------|---------------|-------|--------------------|
| API FS | L4 | Checkout reliability | Q2 | Owns orders path + on-call |
| Web | L3–L4 | Seller UX | Q2 | Contract tests + listing flows |

### Mix heuristics

| Mix | Risk |
|-----|------|
| All senior | Expensive; may under-grow bench |
| All junior | Review/mentor bankruptcy |
| Healthy | Seniors set bar; mids execute; juniors with explicit mentors ([SS-04](../11-soft-skills-leadership/SS-04-mentoring.md)) |

Ratio is contextual — constrain by **mentor hours**, not a meme ratio.

### Interview ↔ leveling

Use [SS-09](../11-soft-skills-leadership/SS-09-interviewing.md) scorecards with **level-specific bars** (L3: executes; L4: owns ambiguity; L5: changes the system).

### Promo & calibration

```text
Promo = sustained level behaviors + business impact
Not: years in seat, or “merged many PRs”
Calibrate with evidence packets; avoid loudness bias
```

### Worst vs best

```text
❌ “We need 10 engineers” with no role map
✅ Roles → levels → scorecards → sequenced hires
❌ Level = years of Java
✅ Level = scope of impact on this product
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Title inflation | Published level rubric |
| Hire ahead of managers | Manager capacity is a constraint |
| Contractor sprawl without owners | Convert or assign A in RACI |
| Ignore internal mobility | Post roles internally first |

### Cost / planning

| Lever | Note |
|-------|------|
| Fully loaded cost | Salary + equity + tools + onboarding time |
| Time-to-productivity | Mentoring plan in offer packet |
| Opportunity cost | Empty seat vs wrong seat |

FinOps depth: [CTO-07](CTO-07-finops.md).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Plan | Hiring plan is a portfolio appendix |
| Bar | Never lower the bar to fill a seat faster |
| Narrative | “We staff streams that can own outcomes” |

**ADR triggers:** adopting a formal level framework; creating Eng Manager track; agency-of-record for hiring.

**Automate:** pipeline SLA; scorecard templates; 30/60/90 onboarding checklist linked to [TRACKS](../TRACKS.md).

**Board one-liner:** “Headcount follows bets and ownership — not vanity burn.”

---

## Exercises

1. **Dummy:** Level vs years-of-experience — one sentence.
2. **Working:** 90-day success criteria for a senior API hire on this monorepo.
3. **CTO memo:** Hiring sequence for growing 3 → 7 engineers — roles and what you won’t hire yet.

## Related

- [CTO-04 Org design](CTO-04-org-design.md) · [CTO-06 Vendors](CTO-06-vendors-cloud.md) · [SS-09 Interviewing](../11-soft-skills-leadership/SS-09-interviewing.md)
- [CTO-02 Strategy](CTO-02-tech-strategy.md) · [SS-04 Mentoring](../11-soft-skills-leadership/SS-04-mentoring.md)
