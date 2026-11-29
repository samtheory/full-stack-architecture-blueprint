# SS-09 — Interviewing engineers (hiring loops)

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Scorecard · structured loops · work-sample · debrief · bias checks |
| Prereqs | [SS-03 Feedback](SS-03-feedback.md) · [SS-04 Mentoring](SS-04-mentoring.md) · [QA-01 Pyramid](../09-quality-testing/QA-01-testing-pyramid.md) helpful |
| Related Docs | [SS-10 Psych safety](SS-10-psych-safety.md) · [SS-08 Cross-team](SS-08-cross-team.md) · [CTO-05 Hiring](../12-cto-executive/README.md) · [`../TRACKS.md`](../TRACKS.md) |

## Learning outcomes

- Design a **hiring loop** from role → scorecard → screens → interviews → debrief → decision.
- Prefer **structured, job-relevant** signals over puzzle theater or “gut.”
- Run a debrief that separates **evidence** from vibe — and reduces bias.
- Know what this marketplace blueprint should probe (Hono/Next seams, authz, delivery judgment).

---

## 1. Dummy

Hiring is a product: **define the job, measure what matters, decide with evidence.**

```mermaid
flowchart LR
  Role[Role + scorecard] --> Screen[Screen]
  Screen --> Loop[Structured loops]
  Loop --> Debrief[Evidence debrief]
  Debrief --> Decide[Hire / no]
  Decide --> Onboard[Onboarding handoff]
```

**Why it exists:** bad hires are the most expensive architecture decision you make.

---

## 2. When to use / when not

| Invest in a structured loop when | Keep lightweight when |
|----------------------------------|----------------------|
| Full-time eng / architect roles | Tiny contractor spike with clear deliverable |
| Role will own money/auth/data paths | Intern shadow with heavy mentoring budget |
| Multiple interviewers | Solo founder emergency hire — still write a scorecard |

**When not:** inventing new interview games every candidate — stabilize the loop, calibrate interviewers.

---

## 3. Working

### Scorecard first

```text
Role: Backend-leaning full-stack (marketplace API)
Must-haves:
  - Owns Hono-style API + tests (createApp / app.request)
  - Authn vs authz clarity; IDOR instinct
  - Written communication (PR/spec)
Nice-to-haves:
  - Postgres + migrations
  - Next BFF familiarity
Anti-goals:
  - Resume-driven K8s with no product judgment
```

Every loop stage maps to a scorecard row (1–4 + evidence notes).

### Loop sketch (year-1 marketplace)

| Stage | Signal | Time |
|-------|--------|------|
| Recruiter / async screen | Motivation, logistics, basics | 20–30m |
| Technical screen | Debugging + small design; not trivia Olympics | 45–60m |
| Work-sample / pair | Extend a listing endpoint + test in a sanitized slice | 60–90m |
| System / architecture | Trade-offs: PaaS vs K8s, contracts, expand/contract | 45–60m |
| Collaboration | Conflict, feedback, mentoring posture ([SS-03](SS-03-feedback.md)–[SS-05](SS-05-conflict.md)) | 30–45m |
| Values / hiring manager | Goals, culture add, questions both ways | 30–45m |

Candidate experience is part of brand — publish what to expect.

### What to probe (this stack)

| Topic | Good prompt shape |
|-------|-------------------|
| Authz | “User A’s id in the URL — what do you check?” |
| Testing | “Where does this assertion live on the pyramid?” |
| Delivery | “Spec vs ADR vs just ship — when?” |
| Incidents | “Checkout 500s after deploy — first 15 minutes?” |
| Data | “Rename a column with zero downtime — approach?” |

Avoid: obscure algorithm gotchas unrelated to the job; live-coding IDE wars that measure anxiety.

### Debrief rules

```text
1. Each interviewer: scorecard scores + written evidence first
2. No “I just liked them” without behavior examples
3. Strong no on must-have beats weak yes on nice-to-have
4. Separate: skill gap (coachable) vs values/safety risk
5. Decide; don’t re-interview forever
```

### Bias reducers (practical)

| Practice | Why |
|----------|-----|
| Same core questions per role | Comparability |
| Work-sample over pedigree worship | Signal on craft |
| Structured notes before group talk | Less anchoring |
| Diverse panel when possible | Blind spots |

### Handoff to onboarding

Hire packet: scorecard strengths/gaps → first 30-day mentoring plan ([SS-04](SS-04-mentoring.md)) + course track pointer ([TRACKS](../TRACKS.md)).

### Worst vs best

```text
❌ “We’ll know them when we see them”
✅ Scorecard + structured evidence
❌ Ten hours of puzzles, zero collaboration signal
✅ Pair on a realistic slice + culture conversation
❌ Debrief becomes loudest-voice veto theater
✅ Evidence first; DRI decides
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Loop measures leetcode, job needs authz | Rewrite scorecard |
| Interviewer untrained | Shadow + rubric practice |
| Slow process loses candidates | Parallel stages; SLA on feedback |
| “Culture fit” as clone filter | Culture *add*; define values explicitly ([SS-10](SS-10-psych-safety.md)) |

### Legal / fairness note

Follow local employment law; avoid discriminatory questions; document consistent process. This course is craft guidance — not legal advice.

### Cost

| Cost | Vs |
|------|-----|
| Interviewer hours | Mis-hire months + team damage |
| Candidate take-home length | Drop-off — keep scoped |

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Bar | Raise the floor; don’t worship unicorns |
| Architects | Interview for judgment + teaching, not only coding speed |
| Org | Leveling/comp live in Phase 9 ([CTO-05](../12-cto-executive/README.md)) |

**ADR triggers:** take-home vs live pair as standard; external hiring partner.

**Automate:** scorecard template; calendar SLA; pipeline metrics (pass-through, time-to-offer).

**Narrative:** “We hire for evidence of craft and collaboration — then we onboard to grow.”

---

## Exercises

1. **Dummy:** Name five stages of a hiring loop.
2. **Working:** Draft a scorecard for “Next-leaning engineer owning listing UX + BFF.”
3. **CTO memo:** Why “culture fit” is dangerous and what you replace it with — five lines.

## Related

- [SS-08 Cross-team](SS-08-cross-team.md) · [SS-10 Psych safety](SS-10-psych-safety.md) · [SS-04 Mentoring](SS-04-mentoring.md)
- [SS-03 Feedback](SS-03-feedback.md) · [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md)
