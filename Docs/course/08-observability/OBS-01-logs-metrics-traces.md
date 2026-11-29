# OBS-01 — Logs / metrics / traces triad

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | Structured logs · metrics · distributed traces · correlation |
| Prereqs | [BE-13](../02-backend-hono-bun/BE-13-observability.md) · [FD-06](../00-foundations/FD-06-debugging.md) |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [SEC-04 OWASP A09](../07-security/SEC-04-owasp-hono-next.md) |

## Learning outcomes

- Explain what **logs**, **metrics**, and **traces** each answer — and when to reach for which.
- Correlate them with **`requestId` / trace id** across Next → Hono → DB.
- Avoid the anti-pattern of one giant log dump as a substitute for metrics and traces.
- Sketch a year-1 telemetry baseline for this marketplace modular monolith.

---

## 1. Dummy

Three tools, three questions:

```mermaid
flowchart TB
  Q1[What happened?] --> Logs
  Q2[Is it healthy / how much?] --> Metrics
  Q3[Where did time go?] --> Traces
```

**Why it exists:** production debugging without the triad is guesswork; with only one pillar you still guess slowly.

---

## 2. When to use / when not

| Pillar | Prefer when | Weak alone when |
|--------|-------------|-----------------|
| **Logs** | One request’s story; audit; error context | Counting “how often” across millions of lines |
| **Metrics** | SLOs, capacity, dashboards, alerts | Reconstructing a single user’s path |
| **Traces** | Latency across hops (web→API→DB→vendor) | Cheap forever storage of every field forever |

**When not:** buying three vendors before stdout JSON + a counter on `/v1` exists ([BE-13](../02-backend-hono-bun/BE-13-observability.md)).

---

## 3. Working

### What each looks like (marketplace)

| Pillar | Example |
|--------|---------|
| Log | `{ requestId, route:"POST /v1/orders", status:201, ms:42, userId }` |
| Metric | `http_requests_total{route,status}` · `http_request_duration_ms` histogram |
| Trace | Span `POST /v1/orders` → child `db.query listings` → child `payments.authorize` |

### Correlation

```text
Client / Next  →  x-request-id + optional traceparent
Hono           →  same ids on every log line + error JSON
Adapters       →  attach span / log fields; don’t invent parallel ids
```

### Year-1 baseline (this blueprint)

```text
1. Structured request logs + requestId (OBS-02 / BE-13)
2. RED metrics on /v1 hot routes (OBS-03)
3. Trace context through API + DB adapter (OBS-04)
4. One SLO + error budget on checkout or listings (OBS-05)
```

### Worst vs best

```text
❌ console.log string soup; SSH one pod; no ids
✅ JSON logs + counters/histograms + optional OTel spans
❌ Metrics for every function name
✅ Golden signals on user-facing routes
❌ Trace everything at 100% forever
✅ Sample success; keep errors / slow traces
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Three silos, no shared id | Mandate requestId/traceId in log schema |
| Log-only “monitoring” | Add RED metrics before paging humans |
| PII in all three pillars | Redaction policy ([SEC-03](../07-security/SEC-03-secrets.md)) |
| APM before health probes | `/health` + `/health/ready` first ([BE-13](../02-backend-hono-bun/BE-13-observability.md)) |

### Cost sketch

| Investment | Pays for |
|------------|----------|
| Stdout JSON | Almost free; container-native |
| Metrics backend | Alerting + SLOs |
| Full APM/traces | MTTR on deep latency — buy when pain is real |

### Link to delivery

DORA **MTTR** and **change fail rate** need these pillars to be honest ([CI-09](../06-cicd/CI-09-dora-metrics.md)).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Logs + RED metrics first; traces when multi-hop pain appears |
| Vendor | Open standards (OTLP) beat lock-in demos |
| Culture | “Can we debug with requestId?” is a ship gate for APIs |

**ADR triggers:** APM vendor · mandatory OpenTelemetry · log retention > N days · PII in telemetry.

**Automate:** contract test that errors include `requestId`; dashboard-as-code later.

**Executive one-liner:** “We see what broke, how often, and where time went — same request id end to end.”

---

## Exercises

1. **Dummy:** Match each pillar to one question (what / how much / where).
2. **Working:** For a slow `GET /v1/listings`, say which pillar you open first and why.
3. **CTO memo:** Year-1 telemetry budget — what you buy vs defer.

## Related

- [OBS-02 Structured logging](OBS-02-structured-logging.md) · [OBS-03 RED/USE](OBS-03-red-use-metrics.md) · [OBS-04 Tracing](OBS-04-distributed-tracing.md) · [OBS-05 SLOs](OBS-05-slos-error-budgets.md)
- [BE-13 Observability hooks](../02-backend-hono-bun/BE-13-observability.md)
