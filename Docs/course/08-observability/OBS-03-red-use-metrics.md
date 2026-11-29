# OBS-03 — RED / USE metrics basics

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | RED · USE · histograms · counters · labels / cardinality |
| Prereqs | [OBS-01](OBS-01-logs-metrics-traces.md) · [OBS-02](OBS-02-structured-logging.md) · [BE-13](../02-backend-hono-bun/BE-13-observability.md) |
| Related Docs | [OBS-05 SLOs](OBS-05-slos-error-budgets.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [SA-10 Capacity](../01-system-architecture/SA-10-capacity.md) |

## Learning outcomes

- Apply **RED** (Rate, Errors, Duration) to Hono `/v1` routes.
- Apply **USE** (Utilization, Saturation, Errors) to processes, pools, and nodes.
- Choose **metric types** (counter, gauge, histogram) and avoid label cardinality blow-ups.
- Wire metrics so SLOs and alerts have something real to eat ([OBS-05](OBS-05-slos-error-budgets.md)).

---

## 1. Dummy

Logs tell stories. **Metrics tell trends** — “are we dying right now?”

```mermaid
flowchart LR
  API[Hono /v1] --> RED[Rate · Errors · Duration]
  Node[Process / DB pool] --> USE[Utilization · Saturation · Errors]
  RED --> Dash[Dashboard / alerts]
  USE --> Dash
```

**Why it exists:** you cannot page a human from a feeling; you page from a threshold on a signal.

---

## 2. When to use / when not

| Prefer metrics when | Prefer logs/traces when |
|---------------------|-------------------------|
| Error rate / latency SLOs | Why *this* user failed |
| Capacity / pool exhaustion | Exact SQL text for one slow query |
| Canary abort decisions ([CI-06](../06-cicd/CI-06-release-strategies.md)) | Full request payload forensics |

**When not:** a unique metric name per listing id — that is a log field, not a label.

---

## 3. Working

### RED (for request-driven services)

| Signal | Meaning | Marketplace example |
|--------|---------|---------------------|
| **Rate** | Requests / time | `http_requests_total` for `POST /v1/orders` |
| **Errors** | Failed / total | 5xx (+ optionally 429); business “failed checkout” if defined |
| **Duration** | Latency distribution | Histogram p50/p95/p99 for `GET /v1/listings` |

```text
Instrument at the Hono edge (same middleware that logs ms).
Label by route template + method + status_class — not raw paths with UUIDs.
```

### USE (for resources)

| Signal | Meaning | Example |
|--------|---------|---------|
| **Utilization** | % busy | CPU; DB pool connections in use / max |
| **Saturation** | Queue depth / wait | Event-loop lag; pool wait time |
| **Errors** | Resource-level failures | Connection errors; disk full |

USE explains *why* RED went bad (pool saturated → duration up).

### Metric types

| Type | Use |
|------|-----|
| Counter | Requests, errors — only goes up |
| Gauge | Pool size, queue depth — up/down |
| Histogram / summary | Latencies — need percentiles |

### Cardinality rules

```text
✅ route="/v1/listings/:id"  method=GET  status="5xx"
❌ listing_id=…  user_id=…  as metric labels
```

High-cardinality dimensions belong in **logs/traces**.

### Minimal Hono sketch

```ts
// conceptual — behind a MetricsPort on deps
metrics.requestCompleted({
  route: matchedRoute, // "/v1/orders"
  method: "POST",
  status: 201,
  ms,
});
```

Keep Prometheus/OTel/vendor details in adapters — domain stays clean ([BE-07](../02-backend-hono-bun/BE-07-composition-root.md)).

### Worst vs best

```text
❌ Average latency only — hides the p99 pain
✅ Histograms + RED on top routes
❌ 10k custom metrics on day one
✅ /v1 golden routes + process USE
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Alert on raw counter without rate | Use rate/increase over a window |
| 4xx counted as SLO errors blindly | Define: usually 5xx (+ timeouts); 401 may be expected |
| Missing success count | Errors need a denominator (rate) |
| Canary without RED | Don’t ship canary ([CI-06](../06-cicd/CI-06-release-strategies.md)) |

### Test seams

- Unit: middleware increments counter on response.
- Staging load: confirm p95 moves under synthetic traffic (Phase 7.3 load basics).

### Tie to capacity

RED/USE feed [SA-10](../01-system-architecture/SA-10-capacity.md) — size from measured saturation, not vibes.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | RED on API + USE on DB pool; one dashboard |
| Growth | Service-level RED per bounded context if you split |
| Cost | Metrics cheap vs traces; still cap custom metrics |

**ADR triggers:** metrics backend · exemplars linking metrics→traces · recording “business RED” (orders/min).

**Automate:** dashboard JSON in repo; alert rules reviewed quarterly.

**Narrative:** “We watch rate, errors, and duration on the money paths — not vanity charts.”

---

## Exercises

1. **Dummy:** Expand RED and USE into six words total.
2. **Working:** Propose labels for `POST /v1/listings` RED metrics.
3. **CTO memo:** Which three marketplace routes get RED first — and why.

## Related

- [OBS-01 Triad](OBS-01-logs-metrics-traces.md) · [OBS-04 Tracing](OBS-04-distributed-tracing.md) · [OBS-05 SLOs](OBS-05-slos-error-budgets.md)
- [BE-13 Hooks](../02-backend-hono-bun/BE-13-observability.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md)
