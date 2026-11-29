# OBS-10 — CTO: reliability as a product feature

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | Reliability roadmap · SLO product · error budgets · investment |
| Prereqs | [OBS-05](OBS-05-slos-error-budgets.md) · [OBS-06](OBS-06-alerting.md) · [OBS-09](OBS-09-profiling-loop.md) |
| Related Docs | [CTO-02 Strategy](../12-cto-executive/CTO-02-tech-strategy.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) |

## Learning outcomes

- Sell reliability as a **user-visible feature**, not invisible tax.
- Fund SLOs, alerts, on-call, and game days like product epics.
- Use error budgets to negotiate roadmap with PM/CEO.
- Avoid five-nines theater that starves delivery.

---

## 1. Dummy

```text
Reliability = users can complete jobs (browse, buy, get paid) as promised.
```

```mermaid
flowchart TB
  Users[User journeys] --> SLOs[SLOs]
  SLOs --> Budget[Error budget]
  Budget --> Roadmap[Feature vs harden]
```

**Why it exists:** unpaid reliability debt becomes churn and support cost.

---

## 2. When to use / when not

| Invest in reliability | Over-invest |
|-----------------------|-------------|
| Money paths, trust | Perfecting unused admin tools |
| Growing traffic | Premature multi-region HA |

---

## 3. Working — productize reliability

| Epic | Outcome |
|------|---------|
| Checkout SLO + burn alerts | Pages that matter |
| Runbooks + on-call | Survivable nights |
| Quarterly game day | Proven failure paths |
| Perf budget on search | CWV / p95 held |

### Narrative

```text
What broke users → what we measure → what we fund next quarter
```

### Worst vs best

```text
❌ “Infra will handle it” with no SLO
✅ Named journeys, budgets, owners, review
```

---

## 4. Rich

| Trade-off | Guidance |
|-----------|----------|
| Ship vs harden | Budget empty → harden |
| Tool sprawl | Few signals, high trust |
| DORA vs SLO | Both — speed without care crashes ([CI-09](../06-cicd/CI-09-dora-metrics.md)) |

---

## 5. Professional / CTO

Reliability is **strategy**: trust compounds. Board language: uptime of revenue paths, incident MTTR, budget burn — not vanity nine counts. Tie to [CTO-02](../12-cto-executive/CTO-02-tech-strategy.md) and marketplace [CTO-12](../12-cto-executive/CTO-12-capstone-marketplace.md).

**ADR triggers:** public status page; formal SLO contracts with customers.

---

## Exercises

1. **Dummy:** One reliability “feature” for marketplace users.
2. **Working:** Quarter roadmap: 2 reliability epics + success metrics.
3. **CTO memo:** How you tell CEO “we’re pausing features for budget burn.”

## Related

- [OBS-05 SLOs](OBS-05-slos-error-budgets.md) · [OBS-06 Alerting](OBS-06-alerting.md) · [CTO-02](../12-cto-executive/CTO-02-tech-strategy.md)
