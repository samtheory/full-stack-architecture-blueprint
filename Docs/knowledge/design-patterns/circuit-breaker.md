# Circuit breaker

## What it is

A **circuit breaker** stops calling a failing dependency for a cool-down period after errors cross a threshold — **open** (fail fast), **half-open** (probe), **closed** (normal). Protects your process from cascading timeouts.

## توضیح فارسی

وقتی PSP یا سرویس خارجی مدام timeout می‌دهد، Circuit Breaker تماس‌ها را قطع می‌کند تا thread/workerها گیر نکنند و سیستم فرصت بهبود داشته باشد.

## 1. Dummy — one diagram + one sentence

```mermaid
stateDiagram-v2
  [*] --> Closed
  Closed --> Open: failures >= N
  Open --> HalfOpen: cool-down elapsed
  HalfOpen --> Closed: probe OK
  HalfOpen --> Open: probe fail
```

**Why:** fail fast and shed load instead of melting your API waiting on a dead PSP.

---

## 2. When / when not · Good · Bad

### When to use

- Outbound HTTP to PSP, email, search
- Dependency latency spikes threaten SLO
- Workers calling flaky third parties

### When not

- In-process function calls
- Your own DB as “circuit” (fix the DB/pool first)
- Hiding bugs without alerts

### Good

- Breaker **per dependency**
- Metrics: state, open count, probe results
- Combined with timeout + retry budget ([SA-09](../../course/01-system-architecture/SA-09-integration-patterns.md))

### Bad

- One global breaker for everything
- Infinite retries behind a closed breaker
- No runbook when open

---

## 3. Working — Hono shape

```ts
// Conceptual — wrap driven adapter, not domain
async function charge(input: ChargeInput) {
  return paymentBreaker.exec(() => stripeAdapter.charge(input));
}
```

React: show degraded UX (“payments temporarily unavailable”) from API error code — don’t implement breaker in the browser for server deps.

---

## 4. Rich — edge cases · testing

| Edge | Practice |
|------|----------|
| Thundering herd on half-open | Single probe / limited permits |
| Idempotent charges | Still require idempotency keys |
| Sticky open | Alert + manual reset path |

**Tests:** simulate failures; assert open after N; assert fast-fail.

---

## 5. CTO — overuse · placement

Placement: driven adapters / infrastructure package — never domain. Cost: library + tuning. Prefer timeouts first; add breaker when dependency unreliability is proven.

**ADR triggers:** first production breaker policy; shared resilience library.

---

## Related

- [adapter](adapter.md) · [proxy](proxy.md) · [event-driven](../architecture-styles/event-driven.md) · [OBS-06](../../course/08-observability/OBS-06-alerting.md)

## Where in this repo

**P1** in [`../PRIORITY.md`](../PRIORITY.md).
