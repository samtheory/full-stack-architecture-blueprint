# SS-05 — Conflict & disagreement (tech fights)

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Interests vs positions · RFC/ADR · decide · disagree-and-commit |
| Prereqs | [SS-01](SS-01-written-comms.md) · [SS-03](SS-03-feedback.md) · [PD-02](../10-product-delivery/PD-02-adrs.md) · [PD-03](../10-product-delivery/PD-03-rfcs.md) |
| Related Docs | [SS-06 Saying no](README.md) · [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md) · [PL-11 Platform pick](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) |

## Learning outcomes

- Separate **positions** (“K8s now”) from **interests** (“fast deploys, low ops load”).
- Move tech fights onto **RFC/ADR paper** with a decision owner and deadline.
- Practice **disagree and commit** without fake harmony or endless reopen.
- Keep conflict about **systems and trade-offs**, not identity.

---

## 1. Dummy

Conflict is normal when stakes and taste differ. Unmanaged conflict becomes politics; managed conflict becomes a **better decision**.

```mermaid
flowchart LR
  Clash[Disagreement] --> Interests[Shared interests]
  Interests --> Options[Options on paper]
  Options --> Decide[DRI decides]
  Decide --> Commit[Disagree and commit]
```

**Why it exists:** architecture is choice under disagreement — silence is not alignment.

---

## 2. When to use / when not

| Engage the conflict when | Defer or refuse when |
|--------------------------|----------------------|
| Decision blocks delivery | Pure preference with no user/ops impact |
| Reversible cost is high if wrong | Bike-shed (naming) — pick and move |
| Safety/reliability/security | Personal attack — stop and reset norms |

**When not:** debating microservice splits during an active Sev1 ([PD-07](../10-product-delivery/PD-07-incident-command.md)).

---

## 3. Working

### Positions → interests

| Position | Possible interests |
|----------|-------------------|
| “We must use K8s” | Isolation, hire signal, multi-service ready |
| “PaaS only” | Ship speed, small team, less toil |
| Shared interest | Year-1 marketplace live; reversible path ([PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)) |

Ask: “What bad outcome are you trying to prevent?”

### Resolution ladder

```text
1. Clarify decision needed + deadline
2. Write options (RFC lite) with consequences
3. Timeboxed comments — blocking only
4. DRI decides; record ADR if sticky
5. Disagree and commit; reopen only with new evidence
```

Tools: [PD-03](../10-product-delivery/PD-03-rfcs.md), [PD-02](../10-product-delivery/PD-02-adrs.md).

### Disagree and commit

```text
I still prefer X because <interest>.
I will execute Y as decided.
I'll raise it again if <metric/evidence> appears.
```

Sabotage after commit is a conduct issue, not a tech debate.

### Facilitator moves (architect as DRI or host)

| Move | Example |
|------|---------|
| Reframe | “We’re choosing ops burden vs flexibility for year-1” |
| Constrain | “Must decide Thursday; spike budget 2 days max” |
| Evidence | “Show p95 or cost — not vibes” |
| Separate | People conflict → private; tech → RFC |

### Worst vs best

```text
❌ Loudest voice wins in a hallway
✅ Written options + named decider
❌ Re-litigate every sprint
✅ Superseding ADR only with new data
❌ “You’re not a real engineer if …”
✅ Challenge the design, respect the person
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Consensus fog | DRI + deadline |
| Conflict avoidance | Forced decision date on the RFC |
| Status-driven arguing | Require interests + evidence |
| Mixing feedback and architecture war | [SS-03](SS-03-feedback.md) private; design public |

### Psychological safety

People must be able to disagree **up** without punishment — or you only hear good news until production ([SS-10](README.md) later).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Argue on paper; decide once; commit |
| Culture | Reward changing one’s mind with evidence |
| Exec | Present options, not internal trench warfare |

**ADR triggers:** any conflict that sets a lasting default (platform, auth, data).

**Automate:** RFC template forces “alternatives” and “decision” sections.

**Narrative:** “We fight ideas in writing — then we row the same direction.”

---

## Exercises

1. **Dummy:** Position vs interest — one marketplace example.
2. **Working:** Two-option RFC sketch for “feature flags for all features vs risky ones only.”
3. **CTO memo:** Disagree-and-commit rules when two seniors deadlock — five lines.

## Related

- [SS-01 Written comms](SS-01-written-comms.md) · [SS-03 Feedback](SS-03-feedback.md) · [SS-04 Mentoring](SS-04-mentoring.md)
- [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md) · [PD-03 RFCs](../10-product-delivery/PD-03-rfcs.md)

---

## Wave 8.2 exit

After SS-01, SS-03, SS-04, and SS-05 you can: write for stakeholders with BLUF, give/receive actionable feedback, mentor/pair with a goal, and resolve tech conflict via interests → options → decide → commit.

**Next:** Phase 8.3 — Hiring & culture (`implement Phase 8 wave 8.3`) · remaining SS topics in later waves.
