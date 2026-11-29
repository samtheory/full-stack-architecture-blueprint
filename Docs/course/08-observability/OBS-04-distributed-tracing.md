# OBS-04 — Distributed tracing (web → API → DB)

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | W3C `traceparent` · spans · OpenTelemetry concepts · sampling |
| Prereqs | [OBS-01](OBS-01-logs-metrics-traces.md) · [OBS-02](OBS-02-structured-logging.md) · [BE-13](../02-backend-hono-bun/BE-13-observability.md) · [FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md) helpful |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [OBS-03 Metrics](OBS-03-red-use-metrics.md) · [PL-06 Deployments](../05-platform-infra/PL-06-deployments-services.md) |

## Learning outcomes

- Model a request as a **trace** of parent/child **spans** across Next/BFF → Hono → DB/vendor.
- Propagate **W3C `traceparent`** (and keep `requestId` for humans/support).
- Instrument at **edges and adapters**, not domain entities.
- Sample wisely so traces explain latency without bankrupting retention.

---

## 1. Dummy

A trace is the **timeline of one request** across services — where the milliseconds went.

```mermaid
sequenceDiagram
  participant Web as Next / BFF
  participant API as Hono
  participant DB as Postgres adapter
  Web->>API: traceparent + x-request-id
  API->>DB: child span query
  DB-->>API: rows
  API-->>Web: response
```

**Why it exists:** p95 is high — logs won’t show whether DB, Stripe, or the handler ate the time.

---

## 2. When to use / when not

| Invest in tracing when | Defer when |
|------------------------|------------|
| Multiple hops (BFF, API, workers, payments) | Single process + clear logs still enough |
| Chronic latency mysteries | You don’t yet have RED metrics ([OBS-03](OBS-03-red-use-metrics.md)) |
| Canary needs span-level comparison | Prototype with one engineer |

**When not:** tracing every internal function call — noise, cost, and privacy risk.

---

## 3. Working

### Core vocabulary

| Term | Meaning |
|------|---------|
| **Trace** | One end-to-end request |
| **Span** | A timed operation inside the trace |
| **Context** | Ids propagated on the wire (`traceparent`) |
| **Exemplar** | Optional link from a metric point to a trace |

### Propagation (this stack)

```text
Browser / mobile
  → Next (optional BFF span)
    → Hono (server span; continue or start trace)
      → DB adapter span
      → HTTP client span (webhooks, Stripe, …)
```

| Header | Role |
|--------|------|
| `traceparent` | W3C trace context |
| `x-request-id` | Stable support/debug id (may equal trace id or stay separate — pick one policy) |

### Where to put instrumentation

| Layer | Instrument? |
|-------|-------------|
| Domain entities / pure use-case core | **No** — keep pure |
| Hono middleware | Yes — inbound HTTP span |
| DB / HTTP adapters | Yes — outbound spans |
| Next Route Handlers | Yes — when they call Hono |

Same rule as DI: telemetry is an **adapter concern** ([BE-07](../02-backend-hono-bun/BE-07-composition-root.md)).

### Span attributes (useful, low cardinality)

```text
http.method, http.route, http.status_code
db.system, db.operation  (not full SQL with literals)
peer.service = "postgres" | "stripe"
```

### Sampling

| Policy | Use |
|--------|-----|
| Head sample 5–10% of successes | Year-1 default sketch |
| Always sample errors + slow (e.g. >1s) | MTTR |
| 100% in staging | Debug + canary |

### Worst vs best

```text
❌ New trace id in every package
✅ Continue incoming context; create children
❌ Span name = raw SQL with user email
✅ db.operation = "listings.findById"
❌ Domain imports Datadog SDK
✅ Telemetry port / OTel API at edges
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Broken context at BFF | Forward `traceparent` / generate once at edge |
| Trace ≠ logs | Put `traceId` on every structured log line |
| Vendor lock-in | Prefer OTLP export; swap backends |
| Workers/async jobs | Pass context into job payload or recreate with link |

### Test seams

- Integration: inbound `traceparent` appears on outbound adapter mock.
- Staging: one slow listing query visible as child span under HTTP span.

### Workers ([BE-08](../02-backend-hono-bun/BE-08-background-jobs.md))

Treat job execution as a new root or linked trace; still log `requestId`/`causationId` from the enqueuing request.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | Context propagation + API/DB spans; vendor optional |
| Mandate OTel | When ≥2 runtimes/services share on-call |
| Privacy | No PII in span attributes by default |

**ADR triggers:** APM vendor · 100% prod sampling · browser RUM tracing.

**Automate:** synthetic trace check in staging smoke; document required headers in API guidelines.

**Narrative:** “Latency has a map — web to SQL — not a blame lottery.”

---

## Exercises

1. **Dummy:** Define trace vs span in one sentence each.
2. **Working:** List spans for “Next BFF creates order → Hono → Postgres → Stripe.”
3. **CTO memo:** Buy APM now vs OTel+stdout later — criteria in five lines.

## Related

- [OBS-01 Triad](OBS-01-logs-metrics-traces.md) · [OBS-03 RED/USE](OBS-03-red-use-metrics.md) · [OBS-05 SLOs](OBS-05-slos-error-budgets.md)
- [BE-13 Hooks](../02-backend-hono-bun/BE-13-observability.md) · [FE-10 BFF](../03-frontend-react-next/FE-10-auth-ux-bff.md)
