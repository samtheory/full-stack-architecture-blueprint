# OBS-08 — Chaos / failure injection lite

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | Controlled failure · game days · timeouts · dependency kill |
| Prereqs | [OBS-07](OBS-07-on-call-incident.md) · [OBS-05](OBS-05-slos-error-budgets.md) · [SA-09](../01-system-architecture/SA-09-integration-patterns.md) |
| Related Docs | [BE-11 Idempotency](../02-backend-hono-bun/BE-11-rate-limits-idempotency.md) · [PL platform](../05-platform-infra/README.md) |

## Learning outcomes

- Practice **small, scheduled failures** to validate alerts and graceful degradation.
- Prefer dependency timeouts and kill-switches over random prod chaos day-1.
- Run a lightweight **game day** before true chaos tooling.
- Never chaos without rollback and blast-radius limits.

---

## 1. Dummy

```mermaid
flowchart LR
  Plan[Plan failure] --> Inject[Inject in staging/prod slice]
  Inject --> Observe[Alerts + UX]
  Observe --> Learn[Fix gaps]
```

**Why it exists:** untested failure modes surprise you during Black Friday.

---

## 2. When to use / when not

| Lite chaos / game day | Avoid |
|-----------------------|-------|
| Staging dependency down | Unsupervised prod experiments |
| Timeout/retry validation | Breaking shared DB without restore plan |
| Alert runbook drill | Chaos as theater without metrics |

---

## 3. Working — year-1 menu

| Experiment | Expect |
|------------|--------|
| Kill PSP sandbox | Orders degrade gracefully; alert fires |
| Slow DB (+latency) | Timeouts; no thread stampede |
| Stop worker | Backlog alert; UX shows pending |

### Rules

```text
✅ Blast radius defined · abort criteria · observer IC
❌ “Let’s see what happens” on Friday prod
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| No alert during drill | Fix OBS-06 first |
| Cascading retries | Backoff + circuit ([SA-09](../01-system-architecture/SA-09-integration-patterns.md)) |
| Data corruption | Never inject destructive writes without snapshot |

---

## 5. Professional / CTO

Chaos is **insurance validation**, not a brand. Budget quarterly game days before buying chaos platforms. Reliability story for board: we rehearse failure.

**ADR triggers:** production chaos tooling; mandatory game-day cadence.

---

## Exercises

1. **Dummy:** One safe staging failure for marketplace.
2. **Working:** Game-day agenda (60 min) with abort criteria.
3. **CTO memo:** Why not full prod chaos in year-1.

## Related

- [OBS-09 Profiling](OBS-09-profiling-loop.md) · [OBS-07](OBS-07-on-call-incident.md)
