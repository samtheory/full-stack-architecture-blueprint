# OBS-05 — SLIs, SLOs, and error budgets

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | SLI · SLO · error budget · burn alerts · reliability vs features |
| Prereqs | [OBS-01](OBS-01-logs-metrics-traces.md) · [OBS-03](OBS-03-red-use-metrics.md) · [SA-02](../01-system-architecture/SA-02-nfrs.md) |
| Related Docs | [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [OBS-06 Alerting](OBS-06-alerting.md) · [SA-10 Capacity](../01-system-architecture/SA-10-capacity.md) |

## Learning outcomes

- Define **SLI** (what you measure), **SLO** (the target), and **error budget** (how much failure you can afford).
- Pick marketplace SLIs from **RED** signals — availability and latency on money paths.
- Use budgets to decide **ship vs harden** without endless “five nines” theater.
- Sketch alerts that fire on **budget burn**, not on every blip ([OBS-06](OBS-06-alerting.md)).

---

## 1. Dummy

An SLO is a **promise about user-visible reliability** — measured, not aspirational slideware.

```mermaid
flowchart LR
  SLI[SLI: success ratio / latency] --> SLO["SLO: e.g. 99.9% OK"]
  SLO --> Budget[Error budget = 1 - SLO]
  Budget --> Decide{Budget left?}
  Decide -->|yes| Ship[Ship features]
  Decide -->|no| Harden[Freeze risk / fix reliability]
```

**Why it exists:** without a budget, every outage is either ignored or treated as existential — neither scales.

---

## 2. When to use / when not

| Adopt SLOs when | Wait when |
|-----------------|-----------|
| You have RED metrics on a critical route ([OBS-03](OBS-03-red-use-metrics.md)) | No traffic / no metrics yet |
| Product and eng need a shared reliability language | Vanity “99.99% everything” with no measurement |
| Canary / release risk decisions need a number | Solo spike on Compose only |

**When not:** 50 SLOs on day one — start with **one** user journey.

---

## 3. Working

### Definitions

| Term | Plain meaning | Example |
|------|---------------|---------|
| **SLI** | Quantitative measure of service level | % of `POST /v1/orders` with status < 500 in 5m |
| **SLO** | Target for that SLI over a window | 99.5% over 30 days |
| **SLA** | Contract with consequences (legal/credits) | Rarely identical to internal SLO — keep stricter internal |
| **Error budget** | Allowed failure = `1 − SLO` | 99.5% → 0.5% failures in the window |

### Marketplace SLI candidates

| Journey | SLI sketch |
|---------|------------|
| Browse listings | Availability: non-5xx for `GET /v1/listings`; Latency: p95 < 300ms |
| Checkout / order create | Availability for `POST /v1/orders`; Latency p95 < 800ms |
| Login | Auth success path — careful: don’t count attacker 401s as budget burn |

**Exclude** from availability SLI (document explicitly): 401/403 from unauthenticated probes if that volume is noise; dependency maintenance windows if product agrees.

### Pick one year-1 SLO

```text
Recommendation sketch:
  SLI: proportion of successful (not 5xx/timeout) requests to POST /v1/orders
  SLO: 99.5% over rolling 30 days
  Budget: 0.5% ≈ 3.6 hours of full failure equivalent
          (or mix of partial errors — compute from request volume)
```

Tune numbers to real traffic after you have data — provisional is fine if labeled provisional.

### Error budget policy (lightweight)

| Budget state | Engineering response |
|--------------|----------------------|
| Healthy (>50% remaining) | Normal feature velocity |
| Warm (<50%) | Prefer reliability work; extra review on risky deploys |
| Exhausted | Feature freeze on that surface; fix until budget recovers |
| Burn too fast | Page / canary abort ([CI-06](../06-cicd/CI-06-release-strategies.md)) |

### Multi-window burn (alert intuition)

```text
Fast burn:   2% budget in 1 hour  → page now
Slow burn:   budget trending out in 3 days → ticket, not 3am page
```

Deep alert design: [OBS-06](README.md).

### SLOs vs DORA

| Reliability (this lesson) | Delivery ([CI-09](../06-cicd/CI-09-dora-metrics.md)) |
|---------------------------|------------------------------------------------------|
| User-facing success/latency | Deploy frequency, lead time, CFR, MTTR |
| Error budget gates risk | CFR explains *why* budget burned after a change |

They complement: a bad deploy can spend budget and raise CFR together.

### Worst vs best

```text
❌ “We aim for five nines” with no SLI
✅ One measured SLO on checkout
❌ Page on every 5xx spike for 30s
✅ Burn-rate alerts + runbooks
❌ Count all 4xx as outages
✅ Define success; document exclusions
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| SLO on CPU instead of user path | User-journey SLIs only for product SLOs |
| Window too short (5m SLO) | Use 30d for policy; short windows for paging |
| Budget ignored by product | Written policy + visible dashboard in planning |
| Too many SLOs | Cap; retire unused |

### Test seams

- Synthetic: force 5xx in staging; confirm SLI calculator moves.
- Review: quarterly — is the SLO still the money path?

### Cost / capacity

Meeting latency SLOs may need more instances or indexes ([SA-10](../01-system-architecture/SA-10-capacity.md), [DB-06](../04-data-stores/DB-06-indexes.md)) — budget makes that spend defensible.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Product | Reliability is a feature with a budget |
| External SLA | Only after internal SLO is green for a period |
| Culture | Spending budget consciously > heroic zero-incident mythology |

**ADR triggers:** first public SLA · changing SLO target · freeze policy when budget hits zero.

**Automate:** SLI from metrics backend; budget dashboard; link deploys to burn ([CI-09](../06-cicd/CI-09-dora-metrics.md)).

**Board one-liner:** “We promise a measured success rate on checkout — and we stop shipping risk when that budget is gone.”

---

## Exercises

1. **Dummy:** Define SLI vs SLO in one line each.
2. **Working:** Draft SLI + SLO + exclusion list for `GET /v1/listings`.
3. **CTO memo:** Feature freeze rules when the order SLO budget is exhausted.

## Related

- [OBS-01 Triad](OBS-01-logs-metrics-traces.md) · [OBS-03 RED/USE](OBS-03-red-use-metrics.md) · [OBS-04 Tracing](OBS-04-distributed-tracing.md)
- [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) · next [OBS-06 Alerting](README.md)

---

## Wave 7.2 exit

After OBS-01–OBS-05 you can: explain the logs/metrics/traces triad, ship structured Hono logs with requestId, apply RED/USE, propagate traces across web→API→DB, and set an SLI/SLO with an error-budget policy.

**Next:** Phase 8.1 — Product delivery (`implement Phase 8 wave 8.1`) · OBS-06+ in later observability waves · Quality core: [QA-01](../09-quality-testing/QA-01-testing-pyramid.md) / [QA-08](../09-quality-testing/QA-08-load-soak.md).
