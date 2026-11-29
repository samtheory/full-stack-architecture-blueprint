# PD-03 — RFCs & design reviews

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | RFC brief · review windows · decision log · async-first |
| Prereqs | [PD-01](PD-01-tech-spec.md) · [PD-02](PD-02-adrs.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [SEC-01 Threat modeling](../07-security/SEC-01-threat-modeling.md) · [SA-03 C4](../01-system-architecture/SA-03-c4.md) |

## Learning outcomes

- Run an **RFC** when a change needs cross-person review before coding.
- Structure design reviews that produce **decisions**, not endless comments.
- Choose **async RFC** vs meeting vs “just PR.”
- Close the loop: Accepted RFC → tickets/slices and optionally an **ADR**.

---

## 1. Dummy

An RFC is a **proposal asking for informed pushback** before the concrete sets.

```mermaid
flowchart LR
  Draft[RFC draft] --> Review[Async comments]
  Review --> Decide[Accept / revise / reject]
  Decide --> Build[Spec slices / ADR]
```

**Why it exists:** surprise architecture in a giant PR is the most expensive review format.

---

## 2. When to use / when not

| RFC when | PR-only when |
|----------|--------------|
| Cross-team or cross-package impact | Localized bugfix |
| New pattern others must copy | Following an existing ADR |
| Irreversible data/API shape | Behind a flag with easy rollback |
| Cost/security/reliability trade-offs | Cosmetic UI |

**When not:** RFC theater for every chore — people stop reading.

---

## 3. Working

### Lightweight RFC template

```markdown
# RFC: <title>
Status: Draft | In review | Accepted | Rejected | Withdrawn
Authors: …
Review-by: <date>
Decision: (filled at close)

## Summary (≤10 lines)
## Motivation
## Proposal
## Alternatives
## Impact (API, data, security, ops, cost)
## Rollout & risks
## Open questions
## Decision record (date, who, outcome)
```

### Review hygiene

| Do | Don’t |
|----|-------|
| Timebox review (e.g. 3–5 business days) | Infinite “LGTM later” |
| Ask for *blocking* vs *nit* | 40 nits on tone |
| Require a named decision maker | Consensus fog with no owner |
| Link C4/sequence if structure changes | Walls of text without a diagram |

### Design review meeting (optional)

```text
15–30 min only if async stalled:
1. Author restates decision needed (2 min)
2. Walk proposal + alternatives (10)
3. Blocking concerns only (10)
4. Decide or schedule ADR write-up (5)
```

### Mapping to this monorepo

| Change | Likely path |
|--------|-------------|
| New `/v1` resource + Zod | Spec + contract note; RFC if multiple apps consume |
| Adopt canary mesh | RFC → ADR ([CI-06](../06-cicd/CI-06-release-strategies.md)) |
| RLS mandatory | RFC → ADR ([SEC-02](../07-security/SEC-02-authn-authz.md)) |
| Microservices split | RFC + capacity honesty ([SA-10](../01-system-architecture/SA-10-capacity.md)) — high bar |

### Worst vs best

```text
❌ Merge first, “we’ll RFC later”
✅ Review before irreversible migrations
❌ RFC = vague vision deck
✅ Concrete proposal + alternatives + decision date
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Comments without decision | Decision section mandatory to close |
| Bike-shedding names | Park in follow-up; decide architecture |
| Accepted but never built | Link epic; expire if stale |
| Duplicate RFCs | Index in Docs or project board |

### Security / reliability hooks

Call out STRIDE ([SEC-01](../07-security/SEC-01-threat-modeling.md)) and SLO impact ([OBS-05](../08-observability/OBS-05-slos-error-budgets.md)) in Impact — reviewers shouldn’t have to invent those questions every time.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Async RFC; meetings are escalations |
| Authority | DRI decides after review window — silence ≠ veto forever |
| Culture | Praise early RFCs that save rework |

**ADR triggers:** Accepted RFC that sets a lasting standard → write ADR same week.

**Automate:** calendar reminder on `Review-by`; template in repo.

**Narrative:** “We argue on paper before we argue in production.”

---

## Exercises

1. **Dummy:** RFC vs ADR — one sentence each.
2. **Working:** Fill Summary + Alternatives for “introduce feature flags for listing redesign.”
3. **CTO memo:** Review window and escalation rules for a 5-person eng team.

## Related

- [PD-01 Tech spec](PD-01-tech-spec.md) · [PD-02 ADRs](PD-02-adrs.md) · [PD-05 Estimation](PD-05-estimation.md) · [PD-07 Incidents](PD-07-incident-command.md)
