# CTO-01 — What a CTO owns (by company stage)

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Stage model · ownership map · CEO partnership · anti-role traps |
| Prereqs | [SS-01](../11-soft-skills-leadership/SS-01-written-comms.md) · [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md) · Phase 8 complete helpful |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [CTO-02 Strategy](CTO-02-tech-strategy.md) · [PL-11 Platform](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) |

## Learning outcomes

- Map **CTO ownership** by stage (pre-seed → scale) without copying a FAANG org chart.
- Separate **strategy, people, systems, risk, and narrative** from day-to-day coding theater.
- Partner with CEO/product on **outcomes**, not on every ticket.
- Avoid common traps: shadow-VP-Eng forever, architecture-only ivory tower, or absentee “vision.”

---

## 1. Dummy

The CTO owns whether technology **creates leverage** for the business — safely, affordably, and on purpose.

```mermaid
flowchart TB
  CEO[CEO / board outcomes] --> CTO
  CTO --> Strategy[Tech strategy]
  CTO --> People[Org + hiring bar]
  CTO --> Systems[Architecture + delivery]
  CTO --> Risk[Security / reliability / vendors]
  CTO --> Narrative[Exec truth]
```

**Why it exists:** “CTO” is not one job — mistaking the stage burns the company or the person.

---

## 2. When to use / when not

| Lean into CTO mode when | Stay hands-on IC-heavy when |
|-------------------------|-----------------------------|
| Multi-person eng; portfolio of bets | Solo or 1–2 builders shipping the first slice |
| External tech narrative (investors, partners) | No product-market signal yet — build |
| Cross-cutting risk (security, cost, platform) | Pure feature spike with clear owner |

**When not:** taking the title to escape coding while nobody owns delivery quality.

---

## 3. Working

### Stage map (marketplace-shaped)

| Stage | CTO emphasis | Still own |
|-------|--------------|-----------|
| **0–2 eng** | Player-coach; ADRs; stack defaults | Quality bar, security basics |
| **3–8 eng** | Strategy + hiring + delivery system | Architecture coherence, on-call |
| **Multi-team** | Org design, platform boundaries, portfolio | Risk, vendors, exec narrative |
| **Scale** | Multi-product/region, compliance depth | Culture, capital allocation with CEO |

This blueprint’s year-1 default: **modular monolith**, managed Postgres, boring compute ([project-blueprint](../../tech-space/project-blueprint.md), [PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)).

### Ownership checklist

| Domain | CTO owns | Delegates |
|--------|----------|-----------|
| Tech strategy / principles | Direction + ADRs | Specs per feature ([PD-01](../10-product-delivery/PD-01-tech-spec.md)) |
| Portfolio of initiatives | Prioritization with CEO/product | Sprint execution |
| Architecture | Boundaries, non-negotiables | Slice design inside bounds |
| Delivery health | DORA/SLO posture ([CI-09](../06-cicd/CI-09-dora-metrics.md), [OBS-05](../08-observability/OBS-05-slos-error-budgets.md)) | Incident IC rotations |
| People | Bar, leveling philosophy | Day-to-day mentoring |
| Vendors / build-buy | Policy + major contracts | Tool admins |
| Board/CEO | Options + risks in plain language | Raw metrics dumps |

### CEO partnership

```text
CEO: what game we win, constraints, capital
CTO: what tech makes possible, cost of delay, risk of path
Together: portfolio bets + kill criteria
```

CTO does not “approve every story.” CTO ensures the **system** can absorb the roadmap.

### Anti-patterns

| Trap | Symptom | Fix |
|------|---------|-----|
| Architecture astronaut | No shipped slices | Time-box design; ship with team |
| Eternal IC | No strategy, bus factor = you | Hire/delegate; write principles |
| Absentee visionary | Slides, no ops | Own DORA/SLO and hiring bar |
| Shadow CEO | Politics over systems | Return to leverage + truth |

### Worst vs best

```text
❌ Title without accountable outcomes
✅ Stage-fit ownership + written strategy
❌ Competing with VP Eng for tickets
✅ Clear split: strategy/system vs execution machine
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Stage mismatch (scale CTO in 3-person shop) | Rewrite role for stage |
| No successor for hands-on paths | Mentoring + docs ([SS-04](../11-soft-skills-leadership/SS-04-mentoring.md)) |
| Tech decisions in Slack only | ADRs ([PD-02](../10-product-delivery/PD-02-adrs.md)) |

### Relationship to VP Eng / Head of Platform

Small company: CTO wears both. Larger: CTO = strategy + org design; VP Eng = execution. Write the split before conflict.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Measure | Business outcomes + delivery health + risk posture |
| Time | Protect maker blocks early; protect strategy blocks later |
| Credibility | Still able to read a PR and an incident timeline |

**ADR triggers:** creating VP Eng role; CTO stop coding policy; external advisory CTO.

**Narrative:** “I own tech leverage and risk for the company’s stage — not every line of code.”

---

## Exercises

1. **Dummy:** Name five domains a CTO typically owns.
2. **Working:** For a 4-eng marketplace, list what you personally do vs delegate this quarter.
3. **CTO memo:** Your stage + top three ownership outcomes for the next 6 months.

## Related

- [CTO-02 Tech strategy](CTO-02-tech-strategy.md) · [CTO-03 Build vs buy](CTO-03-build-vs-buy.md) · [CTO-04 Org](CTO-04-org-design.md)
- [SS-10 Psych safety](../11-soft-skills-leadership/SS-10-psych-safety.md) · [PL-11 Platform pick](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)
