# SS-04 — Mentoring & pairing

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Goals · pairing styles · teaching ladder · growth plans |
| Prereqs | [SS-03](SS-03-feedback.md) · [SS-01](SS-01-written-comms.md) |
| Related Docs | [`../LADDER.md`](../LADDER.md) · [`../TRACKS.md`](../TRACKS.md) · [QA-02 Unit seams](../09-quality-testing/QA-02-unit-seams.md) |

## Learning outcomes

- Mentor with a **goal and feedback loop**, not endless drive-by tips.
- Choose **pairing modes** (driver/navigator, strong-style, shadow) for the task.
- Teach this blueprint using the **Dummy → CTO ladder** instead of dumping links.
- Protect maker time — mentoring is an investment with explicit capacity.

---

## 1. Dummy

Mentoring multiplies the team: one person’s judgment becomes **shared capability**.

```mermaid
flowchart LR
  Goal[Shared goal] --> Practice[Pair / review / teach]
  Practice --> Feedback[Feedback]
  Feedback --> Goal
```

**Why it exists:** hiring seniors only doesn’t scale; growing people does.

---

## 2. When to use / when not

| Mentor / pair when | Solo when |
|--------------------|-----------|
| New domain (authz, migrations, incidents) | Trivial chore the mentee already owns |
| Spreading a new ADR/pattern | You’re the bottleneck on every keystroke |
| Unblocking a stuck engineer | “Help” that is really taking the task away |

**When not:** pairing as surveillance, or mentoring without consent/goals.

---

## 3. Working

### Mentoring contract (lightweight)

```text
Goal (6–8 weeks): ship ownership tests + explain RLS sketch
Cadence: 30 min weekly + ad-hoc pair on risky PRs
Success: mentee drives authz PR; mentor reviews
Out of scope: rewriting their tickets for them
```

### Pairing styles

| Mode | Use |
|------|-----|
| Driver / navigator | Learning a codebase path |
| Strong-style (navigator speaks intent) | Teaching design without hijacking keyboard forever |
| Shadow | Mentee watches IC or design review once |
| Async “pair” | Screencast + checklist for later |

Rotate who drives — mentoring ≠ perpetual navigator ego.

### Teach with the course ladder

| Level | Mentoring move |
|-------|----------------|
| Dummy | One diagram + one sentence why |
| Working | Hands on this repo’s package |
| Rich | Failure modes + tests |
| CTO | Trade-off + ADR trigger |

Point to a **single lesson** ([TRACKS](../TRACKS.md)), then build — don’t assign the whole catalog.

### Marketplace examples

| Topic | Pair on |
|-------|---------|
| Hono authz | Cross-tenant test first ([SEC-02](../07-security/SEC-02-authn-authz.md)) |
| Contracts | Zod fixture + provider test ([QA-04](../09-quality-testing/QA-04-contract-tests.md)) |
| Incidents | Staging rollback drill ([PD-07](../10-product-delivery/PD-07-incident-command.md)) |

### Worst vs best

```text
❌ “Read the monorepo” with no goal
✅ One outcome, one lesson, one pair session
❌ Mentor merges for them every time
✅ Mentee merges; mentor reviews
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Hero mentor burnout | Cap hours; group demos; docs |
| Mentee dependency | Fade support; written runbooks |
| Only juniors mentored | Seniors need stretch mentors too |
| Feedback-free mentoring | Use [SS-03](SS-03-feedback.md) explicitly |

### Measuring

Not “hours paired.” Prefer: mentee-owned PRs, reduced review cycles on a pattern, they teach the next person.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Capacity | Mentoring in plans — not leftover charity |
| Promotion | Teaching is senior evidence |
| Risk | Knowledge silos are incidents waiting |

**ADR triggers:** formal mentorship program; pairing norms on main.

**Automate:** onboarding checklist linking course waves; buddy assignment.

**Narrative:** “We grow architects on purpose — not by survival.”

---

## Exercises

1. **Dummy:** Name two pairing modes and when to use each.
2. **Working:** Write a 6-week mentoring contract for “own the listings API tests.”
3. **CTO memo:** How much mentoring capacity per senior per week — and what gets cut instead.

## Related

- [SS-01 Written comms](SS-01-written-comms.md) · [SS-03 Feedback](SS-03-feedback.md) · [SS-05 Conflict](SS-05-conflict.md)
- [LADDER](../LADDER.md) · [TRACKS](../TRACKS.md)
