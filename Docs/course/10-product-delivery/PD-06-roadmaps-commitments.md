# PD-06 — Roadmaps vs delivery commitments

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Roadmap intent · commitments · buffers · error budgets |
| Prereqs | [PD-04](PD-04-vertical-slices.md) · [PD-05](PD-05-estimation.md) · [OBS-05](../08-observability/OBS-05-slos-error-budgets.md) |
| Related Docs | [PD-10 Portfolio](PD-10-cto-portfolio.md) · [CTO-02 Strategy](../12-cto-executive/CTO-02-tech-strategy.md) |

## Learning outcomes

- Separate **direction** (roadmap) from **promise** (commitment).
- Commit only near-term slices with clear DoD.
- Protect reliability/error-budget work on the roadmap.
- Communicate uncertainty without fake precision.

---

## 1. Dummy

```text
Roadmap = “we intend to improve search this quarter”
Commitment = “checkout sandbox ships Friday”
```

```mermaid
flowchart LR
  Roadmap[Roadmap themes] --> Now[Committed slices]
  Roadmap --> Later[Options / bets]
```

**Why it exists:** treating a slide as a contract burns trust.

---

## 2. When to use / when not

| Commit | Keep as roadmap only |
|--------|----------------------|
| Next 1–2 slices sized | Multi-quarter platform rewrite |
| External launch date with buffer | Speculative R&D |

---

## 3. Working

| Artifact | Contains |
|----------|----------|
| Roadmap | Themes, outcomes, ordered bets |
| Sprint/iteration plan | Named slices + owners |
| Status update | Commitments vs risks ([PD-09](PD-09-stakeholder-updates.md)) |

### Worst vs best

```text
❌ Date every theme on a year roadmap
✅ Commit near-term; theme the rest
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Feature-only roadmap | Add reliability/security slices |
| Sandbag forever | Transparent ranges ([PD-05](PD-05-estimation.md)) |
| Silent slips | Early stakeholder update |

---

## 5. Professional / CTO

Roadmaps are **strategy communication**; commitments are **trust**. Board gets themes + a few dated milestones — not a Gantt fantasy ([PD-10](PD-10-cto-portfolio.md)).

**ADR triggers:** changing planning cadence (OKRs vs slices).

---

## Exercises

1. **Dummy:** Rewrite one fake commitment as a theme.
2. **Working:** Q roadmap: 2 commitments + 3 themes.
3. **CTO memo:** How error budget empty changes the roadmap.

## Related

- [PD-08 Postmortems](PD-08-postmortems.md) · [PD-04 Slices](PD-04-vertical-slices.md)
