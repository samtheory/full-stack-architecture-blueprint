# OBS-06 — Alerting that humans can survive

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | Symptom alerts · burn rates · pages vs tickets · runbooks |
| Prereqs | [OBS-05](OBS-05-slos-error-budgets.md) · [OBS-03](OBS-03-red-use-metrics.md) · [OBS-02](OBS-02-structured-logging.md) |
| Related Docs | [OBS-07 On-call](OBS-07-on-call-incident.md) · [PD-07 IC](../10-product-delivery/PD-07-incident-command.md) |

## Learning outcomes

- Alert on **user symptoms** and SLO burn — not every container restart.
- Separate **page** (wake human) vs **ticket** (fix tomorrow).
- Attach a **runbook** link to every page.
- Reduce alert noise so on-call stays sustainable.

---

## 1. Dummy

```mermaid
flowchart LR
  Symptom[User-visible broken] --> Page[Page on-call]
  Cause[Disk 70%] --> Ticket[Ticket / dashboard]
```

**Why it exists:** noisy pages train people to ignore real fires.

---

## 2. When to use / when not

| Page | Don’t page |
|------|------------|
| Checkout error rate burn | Single 500 in staging |
| API latency SLO burning fast | CPU blip recovered |
| Payment webhook backlog critical | Log volume high with no user impact |

---

## 3. Working

### Alert design

```text
Symptom → threshold / burn → severity → owner → runbook URL
```

| Marketplace example | Severity |
|---------------------|----------|
| `/v1/orders` 5xx burn | Page |
| p95 listing read > SLO | Page if sustained |
| Worker queue depth rising | Ticket → page if SLA breached |

### Worst vs best

```text
❌ Page on every pod restart
✅ Page when users can’t pay / browse critically
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Flapping alerts | Longer windows; hysteresis |
| Orphan alerts | Delete or add runbook |
| Duplicate pages | Dedupe by service + symptom |

---

## 5. Professional / CTO

Alert quality is a **reliability investment**. Track pages per week and % actionable. Goal: fewer pages, higher trust.

**ADR triggers:** paging vendor choice; SLO burn alert policy.

---

## Exercises

1. **Dummy:** One page vs one ticket for marketplace.
2. **Working:** Write alert text + runbook outline for checkout 5xx.
3. **CTO memo:** How you’d cut page volume 50% without blind spots.

## Related

- [OBS-07 On-call](OBS-07-on-call-incident.md) · [OBS-05 SLOs](OBS-05-slos-error-budgets.md)
