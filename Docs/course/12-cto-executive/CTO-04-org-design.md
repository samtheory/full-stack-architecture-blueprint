# CTO-04 — Org design (teams, platforms, embedding)

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Team topologies lite · platform · embedding · Conway · modular monolith |
| Prereqs | [CTO-01](CTO-01-cto-owns.md) · [CTO-02](CTO-02-tech-strategy.md) · [SS-08 Cross-team](../11-soft-skills-leadership/SS-08-cross-team.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../../knowledge/architecture-styles/modular-monolith.md`](../../knowledge/architecture-styles/modular-monolith.md) · [CTO-05 Staffing](CTO-05-hiring-leveling.md) · [SS-10 Psych safety](../11-soft-skills-leadership/SS-10-psych-safety.md) |

## Learning outcomes

- Design eng org shapes that fit **stage and architecture** — not a copy of Big Tech.
- Prefer **stream-aligned** marketplace teams over premature platform empires.
- Apply **Conway’s law** deliberately: team seams ↔ package/API seams.
- Know when to embed specialists vs centralize platform/security.

---

## 1. Dummy

Org design is **how cognitive load and ownership are sliced** so the product can ship.

```mermaid
flowchart LR
  Users --> Squad[Stream team]
  Squad --> Mono[Modular monolith]
  Platform[Thin platform] --> Squad
  Security[Security embed / consult] --> Squad
```

**Why it exists:** wrong team boundaries create thrash at the same places wrong service boundaries do.

---

## 2. When to use / when not

| Redesign org when | Don’t reorg when |
|-------------------|------------------|
| Cognitive load / handoff pain is chronic | One bad quarter of delivery |
| Architecture split is real (multiple products) | You want to look “scaled” for investors |
| On-call or platform bottleneck is structural | Avoiding a performance conversation |

**When not:** creating a Platform team of one before anyone feels platform pain.

---

## 3. Working

### Year-1 marketplace default (this blueprint)

```text
One stream-aligned squad owning:
  apps/web + apps/api + packages/domain|application|contracts|db
Thin “platform” = shared CI, Compose, PaaS wiring — often the same people part-time
Mobile (Capacitor) joins when the product bet is real — don’t staff a hollow mobile org
```

Architecture stays a **modular monolith** until earned otherwise ([project-blueprint](../../tech-space/project-blueprint.md)).

### Topology lite

| Shape | Use | Avoid |
|-------|-----|-------|
| **Stream-aligned** | End-to-end marketplace journey | Fragment by layer only (FE team vs BE team forever) |
| **Platform** | Reduce cognitive load (CI, observability, golden paths) | Ticket farm with no product empathy |
| **Enabling** | Temporarily raise skills (security, data) | Permanent dependency that blocks ship |
| **Complicated-subsystem** | Rare: payments/ledger specialists | Inventing one for every hard file |

### Conway ↔ monorepo

| Team seam | Code seam |
|-----------|-----------|
| Web ↔ API ownership fight | Missing `packages/contracts` ownership ([QA-04](../09-quality-testing/QA-04-contract-tests.md)) |
| “DB team” vs “app team” | Ports ignored; raw SQL everywhere |
| Platform vs product | No golden path; every app reinvents deploy |

Design teams to match **desired** architecture — or change architecture to match unavoidable org constraints, consciously ([SS-08](../11-soft-skills-leadership/SS-08-cross-team.md)).

### Embedding vs centralizing

| Function | Year-1 | Later |
|----------|--------|-------|
| Security | Embed checklist + consult ([SEC-01](../07-security/SEC-01-threat-modeling.md)) | Security partner / team |
| Design | Embedded or fractional | Design system ownership |
| Data/analytics | Shared with product | Dedicated if load grows |
| Platform | Part-time rotation | Full platform when ≥2 streams |

### Interaction modes

```text
Product squad ← collaboration → Platform (self-service preferred)
Product squad ← facilitating → Enabling (time-boxed)
Avoid: X-as-a-Service platform that only takes Jira tickets forever
```

### Worst vs best

```text
❌ FE / BE / QA silos for a 6-person eng org
✅ One stream team + clear contracts + shared on-call
❌ Platform team before second product surface
✅ Golden paths in the monorepo first
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Reorg as strategy substitute | Fix portfolio/principles ([CTO-02](CTO-02-tech-strategy.md)) |
| Matrix with no Accountable | RACI ([SS-08](../11-soft-skills-leadership/SS-08-cross-team.md)) |
| Hero IC as unofficial platform | Staff or document golden path |
| Safety collapse after reorg | Explicit norms ([SS-10](../11-soft-skills-leadership/SS-10-psych-safety.md)) |

### Evolution path

```text
1. Single squad modular monolith
2. Second stream (e.g. seller tools) + shared packages
3. Platform extraction when duplication tax > coordination tax
4. Service split only with org + ops ready
```

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Optimize for fewer handoffs on money paths |
| Metric | Time-to-merge for cross-package changes; incident ownership clarity |
| Board | Org chart follows strategy — not vanity headcount |

**ADR triggers:** first platform team; splitting FE/BE orgs; creating a second product stream.

**Automate:** CODEOWNERS aligned to teams; on-call rotations match ownership.

**Narrative:** “We staff streams that can ship end-to-end — platform exists to accelerate them.”

---

## Exercises

1. **Dummy:** What is a stream-aligned team in one sentence?
2. **Working:** Sketch org for 8 engineers: marketplace core + light platform duties.
3. **CTO memo:** When you would create a dedicated platform team — triggers and risks.

## Related

- [CTO-05 Hiring/leveling](CTO-05-hiring-leveling.md) · [CTO-06 Vendors](CTO-06-vendors-cloud.md) · [CTO-02 Strategy](CTO-02-tech-strategy.md)
- [SS-08 Cross-team](../11-soft-skills-leadership/SS-08-cross-team.md) · [modular monolith](../../knowledge/architecture-styles/modular-monolith.md)
