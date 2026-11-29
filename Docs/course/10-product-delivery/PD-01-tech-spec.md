# PD-01 — From problem → tech spec

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Problem brief · TECH.md / design note · acceptance · NFRs |
| Prereqs | [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) · [SA-03 C4](../01-system-architecture/SA-03-c4.md) helpful |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [PD-02 ADRs](PD-02-adrs.md) · [PD-03 RFCs](PD-03-rfcs.md) · [PD-04 Slices](README.md) |

## Learning outcomes

- Turn a product problem into a **tech spec** others can build from — not a novel and not a ticket dump.
- Separate **problem / goals / non-goals** from **design** and **acceptance**.
- Size the spec to risk: one-pager vs multi-section when boundaries change.
- Know when to stop writing and open an **ADR** or **RFC** instead.

---

## 1. Dummy

A tech spec answers: **what are we building, why, for whom, and how will we know it’s done?**

```mermaid
flowchart LR
  Problem[Problem / user need] --> Spec[Tech spec]
  Spec --> Build[Vertical slices]
  Spec --> ADR[ADR if decision sticks]
  Spec --> RFC[RFC if broad review]
```

**Why it exists:** Slack threads are not a durable contract between product and engineering.

---

## 2. When to use / when not

| Write a spec when | Skip or miniaturize when |
|-------------------|--------------------------|
| New user-facing capability (listings, checkout) | Typo / copy / pure refactor with clear PR |
| Cross-package or API contract change | One-line bug with obvious fix |
| Security, data, or money involved | Spike explicitly labeled throwaway |

**When not:** polishing a 20-page spec while the problem statement is still fuzzy — fix the problem brief first.

---

## 3. Working

### Minimal template (marketplace)

```markdown
# <Feature> — tech spec
Status: Draft | Review | Accepted
Owner: …
Reviewers: …

## 1. Problem
## 2. Goals / non-goals
## 3. Users & constraints
## 4. Proposed design (C4 sketch + main flows)
## 5. API / data changes
## 6. Security & privacy notes
## 7. Observability & SLOs
## 8. Rollout / flags / migrations
## 9. Test plan (pyramid layer)
## 10. Open questions
## 11. Acceptance criteria
```

### Section cheat sheet

| Section | Good content |
|---------|--------------|
| Problem | User pain + business why — not “add endpoint” |
| Non-goals | What we defer (e.g. multi-currency v1) |
| Design | Sequence or flowchart; link packages touched |
| API/data | Zod/contracts impact ([QA-04](../09-quality-testing/QA-04-contract-tests.md)); expand/contract ([DB-05](../04-data-stores/DB-05-migrations.md)) |
| Security | STRIDE lite ([SEC-01](../07-security/SEC-01-threat-modeling.md)) |
| Observability | requestId, RED on new routes ([OBS-02](../08-observability/OBS-02-structured-logging.md)) |
| Acceptance | Testable bullets — “seller can update own price; other seller gets 404” |

### Size ladder

| Risk | Artifact |
|------|----------|
| Small | PR description + checklist |
| Medium | Spec sections 1–2 pages |
| Large / cross-team | Spec + [RFC](PD-03-rfcs.md) |
| Sticky choice | Spec points to [ADR](PD-02-adrs.md) |

### Worst vs best

```text
❌ Spec = list of tasks with no problem or acceptance
✅ Problem → design → acceptance; tasks fall out of slices
❌ Design before goals/non-goals
✅ Non-goals kill scope creep early
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Spec never updated after build | Mark Accepted; amend or supersede |
| Hidden ADR inside a wall of prose | Extract decision to `tech-space/decisions/` |
| Acceptance only happy path | Add abuse/authz cases |
| No owner | Spec without owner is a draft forever |

### Link to delivery

Estimation ([PD-05](PD-05-estimation.md)) uses the spec’s open questions as uncertainty. Slices ([PD-04](README.md)) cut the design into shippable increments.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Spec for anything that crosses API/data/security |
| Culture | Review for clarity, not performance theater |
| Tooling | Store in `Docs/` or ticket wiki — searchable |

**ADR triggers:** the design forces a lasting stack/boundary choice.

**Automate:** PR template link “spec URL”; CI doesn’t enforce prose — humans do.

**Narrative:** “We write enough to build and challenge — then we ship slices.”

---

## Exercises

1. **Dummy:** Name four sections every medium tech spec should have.
2. **Working:** Draft goals/non-goals/acceptance for “seller can pause a listing.”
3. **CTO memo:** When a one-pager beats a full template — five lines.

## Related

- [PD-02 ADRs](PD-02-adrs.md) · [PD-03 RFCs](PD-03-rfcs.md) · [PD-05 Estimation](PD-05-estimation.md)
- [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) · [SA-14 Capstone](../01-system-architecture/SA-14-capstone-c4-adr.md)
