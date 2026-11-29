# SS-10 — Building psychological safety (eng culture)

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Safety · blameless learning · speak-up · norms · on-call culture |
| Prereqs | [SS-03](SS-03-feedback.md) · [SS-05](SS-05-conflict.md) · [PD-07](../10-product-delivery/PD-07-incident-command.md) |
| Related Docs | [SS-08 Cross-team](SS-08-cross-team.md) · [SS-09 Interviewing](SS-09-interviewing.md) · [OBS-05 SLOs](../08-observability/OBS-05-slos-error-budgets.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) |

## Learning outcomes

- Define **psychological safety** as “safe to take interpersonal risks” — not “safe from standards.”
- Install **engineering culture norms** that make speak-up, postmortems, and disagreement normal.
- Separate **accountability for systems** from humiliation of people.
- Spot safety killers (blame theater, hero worship, silent meetings) and counter them.

---

## 1. Dummy

Psychological safety means people can say **“I don’t know,” “this is risky,” or “I disagree”** without career punishment.

```mermaid
flowchart LR
  Speak[Speak up] --> Learn[Learn / fix system]
  Learn --> Trust[Trust]
  Trust --> Speak
```

**Why it exists:** without safety you get silence, then surprises in production — and fake harmony in planning.

---

## 2. When to use / when not

| Invest in safety when | Don’t confuse safety with |
|-----------------------|---------------------------|
| On-call, incidents, RFCs, hiring debriefs | Zero performance standards |
| Fast-changing marketplace codebase | Avoiding hard feedback forever |
| Cross-team dependencies | “Anything goes” quality |

**When not:** using “safety” as a shield against [SS-03](SS-03-feedback.md) or against deciding ([SS-05](SS-05-conflict.md)).

---

## 3. Working

### Engineering culture notes (this blueprint)

| Norm | Practice |
|------|----------|
| Written decisions | Specs / ADRs / RFCs over hallway law |
| Tests as citizenship | Pyramid + contracts on money paths ([QA-01](../09-quality-testing/QA-01-testing-pyramid.md)) |
| UI ≠ security boundary | Authz owned by API ([SEC-02](../07-security/SEC-02-authn-authz.md)) |
| Restore before root-cause theater | IC model ([PD-07](../10-product-delivery/PD-07-incident-command.md)) |
| Blameless → action | Postmortem with owners and dates |
| Disagree and commit | Conflict on paper, then row together |
| Teach on purpose | Mentoring capacity ([SS-04](SS-04-mentoring.md)) |

Culture is what you **reward and punish**, not the values poster.

### Safety signals (healthy)

```text
- Junior flags a prod risk in channel; thanked; fixed
- Senior says “I was wrong; ADR supersedes”
- Postmortem focuses on missing test/guardrail
- Meeting: quiet people invited; dissent recorded
```

### Safety killers

| Killer | Counter |
|--------|---------|
| Public ridicule for mistakes | Private coaching; system fix public |
| Only heroes praised | Praise prevention, tests, good RFCs |
| Leaders never admit error | Model receiving feedback |
| “Don’t bring problems” | Ask for risks in planning |
| Retaliation after speak-up | Leadership consequence — non-negotiable |

### High standards + safety

```text
Safety  = interpersonal risk is OK
Quality = bar for user impact stays high
Together = people report bugs early; we still require tests
```

Low bar ≠ kindness. Clear bar + coaching is kindness.

### On-call culture

| Healthy | Unhealthy |
|---------|-----------|
| Runbooks, rollback rights, backup | Hero alone at 3am with no digests |
| Pages for user pain / SLO burn | Pages for noise |
| Comp/time for interruption | Badge of suffering |

Ties to [OBS-05](../08-observability/OBS-05-slos-error-budgets.md) and DORA MTTR ([CI-09](../06-cicd/CI-09-dora-metrics.md)).

### Worst vs best

```text
❌ “We’re a family” + punish bad news
✅ High trust + high standards + written learning
❌ Blame the last deployer
✅ What allowed the bad deploy to hurt users?
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Safety workshop, unchanged incentives | Change review/incident/promo signals |
| Toxic high-performer protected | Address behavior or lose the team |
| Fake blameless (still whisper-blame) | Leaders shut down blame in the room |
| Oversharing without boundaries | Safety ≠ mandatory vulnerability dump |

### Measuring (lightweight)

Not a vanity survey alone. Watch: incident speak-up latency, RFC dissent quality, exit interview themes, whether juniors open risky PRs.

### Hiring link

Interview for curiosity and ownership — reject brilliance-without-respect ([SS-09](SS-09-interviewing.md)). Culture add, not culture clone.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Job | Make truth cheaper than silence |
| Promo | Reward teaching, reliability, and clean decisions |
| Board | Reliability culture is a risk control |

**ADR triggers:** on-call policy; blameless postmortem mandate; values doc if stage needs it.

**Automate:** incident templates; postmortem tracker; not “safety KPIs” that people game.

**Narrative:** “We tell hard truths early, fix systems, and keep the quality bar.”

---

## Exercises

1. **Dummy:** Psychological safety in one sentence — and what it is *not*.
2. **Working:** Rewrite a blamey incident chat into a blameless first update + system question.
3. **CTO memo:** Three culture norms you’ll enforce in year-1 marketplace eng — and how.

## Related

- [SS-08 Cross-team](SS-08-cross-team.md) · [SS-09 Interviewing](SS-09-interviewing.md) · [SS-05 Conflict](SS-05-conflict.md)
- [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md) · [SS-03 Feedback](SS-03-feedback.md)
