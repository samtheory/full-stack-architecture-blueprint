# SS-03 — Giving & receiving feedback

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Behavior-impact · PR review tone · 1:1s · growth vs blame |
| Prereqs | [SS-01](SS-01-written-comms.md) · [QA-01](../09-quality-testing/QA-01-testing-pyramid.md) helpful |
| Related Docs | [SS-04 Mentoring](SS-04-mentoring.md) · [SS-05 Conflict](SS-05-conflict.md) · [PD-08 Postmortems](../10-product-delivery/README.md) |

## Learning outcomes

- Give feedback that is **specific, timely, and about behavior/impact** — not character.
- Receive feedback without collapsing into defense or false agreement.
- Keep **PR review** as craft coaching, not dominance theater.
- Separate **performance feedback** from **incident learning** (blameless systems).

---

## 1. Dummy

Feedback is information that helps someone **change a next action** — not a verdict on their worth.

```mermaid
flowchart LR
  Observe[Observed behavior] --> Impact[Impact]
  Impact --> Ask[Request / offer]
  Ask --> Next[Next experiment]
```

**Why it exists:** silent resentment and surprise performance reviews both destroy teams.

---

## 2. When to use / when not

| Give feedback when | Wait or change channel when |
|--------------------|----------------------------|
| Pattern repeats (not one typo) | You’re flooded with emotion — cool off first |
| You own the outcome together | Public shaming would be the point |
| PR teaches a reusable rule | Preference-only nits without “why” |

**When not:** using “feedback” to win an architecture argument — use RFC/ADR ([PD-03](../10-product-delivery/PD-03-rfcs.md), [SS-05](SS-05-conflict.md)).

---

## 3. Working

### Behavior → impact → ask

```text
When you merged without the ownership test on PATCH listings,
we shipped an IDOR risk and burned trust with QA.
Please add the cross-tenant case before the next authz PR —
I can pair for 25 minutes if useful.
```

| Avoid | Prefer |
|-------|--------|
| “You’re careless” | “This PR skipped the authz matrix we agreed” |
| “Always / never” | Specific instance + pattern if real |
| Drive-by sarcasm | Direct + respectful |

### Receiving

```text
1. Pause — paraphrase what you heard
2. Ask one clarifying question
3. Separate: agree / disagree / need data
4. Commit to a next experiment (or explain constraint)
```

False “you’re right” with no change is worse than honest disagreement.

### PR review as feedback

| Do | Don’t |
|----|-------|
| Label blocking vs nit | Block on style without team standard |
| Point to lesson/ADR/rule | Vague “this feels wrong” |
| Offer alternative sketch | Rewrite the whole PR unasked |
| Thank good tests/seams | Only comment on failures |

Align comments with pyramid and contracts ([QA-01](../09-quality-testing/QA-01-testing-pyramid.md), [QA-04](../09-quality-testing/QA-04-contract-tests.md)).

### 1:1 cadence

| Cadence | Content |
|---------|---------|
| Weekly/biweekly | Career + blockers + one feedback each way |
| After milestone | What to repeat / change |
| Never only | Feedback saved for annual review |

### Worst vs best

```text
❌ Feedback only when angry or in public channels
✅ Private, soon, specific, with a next step
❌ “LGTM” forever then surprise PIP energy
✅ Small course-corrections continuously
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Feedback as status flex | Peer tone; invite theirs first |
| Sandwich method fog | Clear ask; praise separately when real |
| Identity attack | Restart with behavior/impact |
| Ignoring systemic causes | Fix process too (templates, CI) |

### Incidents

Blameless postmortem ≠ no feedback. Systems first; individual coaching private if skill gap ([PD-07](../10-product-delivery/PD-07-incident-command.md)).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Culture | Feedback is expected maintenance, not drama |
| Leaders | Model receiving in public (“changed my mind because…”) |
| Risk | High-performer jerks — address behavior or lose the team |

**ADR triggers:** none usually; eng values doc optional.

**Automate:** PR templates for “blocking vs nit”; not sentiment bots as a substitute.

**Narrative:** “We tell the truth early so people can grow and systems can improve.”

---

## Exercises

1. **Dummy:** Rewrite “You’re bad at testing” into behavior-impact-ask.
2. **Working:** Draft two PR comments — one blocking, one nit — on a missing contract test.
3. **CTO memo:** How feedback works during and after Sev1 — five lines.

## Related

- [SS-01 Written comms](SS-01-written-comms.md) · [SS-04 Mentoring](SS-04-mentoring.md) · [SS-05 Conflict](SS-05-conflict.md)
- [PD-03 RFCs](../10-product-delivery/PD-03-rfcs.md)
