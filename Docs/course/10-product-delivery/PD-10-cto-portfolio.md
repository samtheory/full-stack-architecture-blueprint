# PD-10 — CTO: portfolio prioritization

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Portfolio · bets · kill criteria · capacity · strategy link |
| Prereqs | [PD-06](PD-06-roadmaps-commitments.md) · [PD-09](PD-09-stakeholder-updates.md) · [CTO-02](../12-cto-executive/CTO-02-tech-strategy.md) |
| Related Docs | [CTO-12 Capstone](../12-cto-executive/CTO-12-capstone-marketplace.md) · [OBS-10 Reliability](../08-observability/OBS-10-cto-reliability-product.md) · [QA-10 Gates](../09-quality-testing/QA-10-cto-quality-gates.md) |

## Learning outcomes

- Prioritize a **portfolio** of bets — not a single backlog fantasy.
- Allocate capacity across feature, reliability, security, and platform.
- Define kill/scale criteria for experiments.
- Tie portfolio to tech strategy and marketplace outcomes.

---

## 1. Dummy

```mermaid
flowchart TB
  Capacity[Eng capacity] --> F[Features]
  Capacity --> R[Reliability]
  Capacity --> S[Security/privacy]
  Capacity --> P[Platform/DX]
```

**Why it exists:** 100% feature allocation creates silent outages and attrition.

---

## 2. When to use / when not

| Portfolio view | Skip |
|----------------|------|
| ≥2 teams or many themes | Solo weekend spike |
| Board/CEO planning | Every ticket grooming |

---

## 3. Working — year-1 sketch

| Bucket | Example share |
|--------|---------------|
| Marketplace features | ~50–60% |
| Reliability / SLO | ~15–20% |
| Security / compliance lite | ~10% |
| Platform / DX | ~10–15% |

Adjust with error budget and incidents.

### Kill criteria

```text
Bet: new search ranking — kill if no conversion lift in 6 weeks
```

### Worst vs best

```text
❌ Everything P0
✅ Ranked outcomes + capacity math + kill dates
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Shadow work | Visible portfolio |
| Never kill bets | Pre-committed exit |
| Strategy drift | Re-read [CTO-02](../12-cto-executive/CTO-02-tech-strategy.md) quarterly |

---

## 5. Professional / CTO

Portfolio is how strategy becomes **calendar**. Say no with data ([SS-06](../11-soft-skills-leadership/README.md) backlog). Capstone practice: [CTO-12](../12-cto-executive/CTO-12-capstone-marketplace.md).

**ADR triggers:** formal investment committee; OKR vs slice hybrid.

---

## Exercises

1. **Dummy:** Four portfolio buckets for this monorepo.
2. **Working:** Capacity split for a quarter with empty error budget.
3. **CTO memo:** One bet you’d kill and why.

## Related

- [PD-06 Roadmaps](PD-06-roadmaps-commitments.md) · [CTO-02](../12-cto-executive/CTO-02-tech-strategy.md) · [PD-09 Updates](PD-09-stakeholder-updates.md)
