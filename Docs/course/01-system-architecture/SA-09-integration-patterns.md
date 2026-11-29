# SA-09 — Integration patterns (sync, async, ACL)

| Field | Value |
|-------|--------|
| Category | 01-system-architecture |
| Status | `complete` |
| Stack | Sync HTTP · async jobs/events · ACL · timeouts · idempotency |
| Prereqs | [SA-01](SA-01-what-architecture-is.md) · [SA-02](SA-02-nfrs.md) · [BE-11](../02-backend-hono-bun/BE-11-rate-limits-idempotency.md) helpful |
| Related Docs | [`../../knowledge/COURSE.md`](../../knowledge/COURSE.md) · [BE-08 Workers](../02-backend-hono-bun/BE-08-workers-queues.md) · [BE-10 Webhooks](../02-backend-hono-bun/BE-10-uploads-webhooks.md) |

## Learning outcomes

- Choose **sync vs async** integration for marketplace edges (PSP, email, search).
- Use an **anti-corruption layer (ACL)** when foreign models must not leak inward.
- Apply timeouts, retries, and idempotency so integrations don’t corrupt domain state.
- Keep year-1 default: **sync HTTP + jobs**, not an event bus by fashion.

---

## 1. Dummy

Integration is how **our system talks to another** — same process, HTTP, queue, or webhook.

```mermaid
flowchart LR
  API[Hono API] -->|sync HTTPS| PSP[Payment provider]
  API -->|enqueue| Jobs[Worker]
  Jobs -->|async| Mail[Email SaaS]
  PSP -->|webhook| API
```

**Why it exists:** every external call is a failure domain.

---

## 2. When to use / when not

| Pattern | Prefer when | Avoid when |
|---------|-------------|------------|
| **Sync HTTP** | Need answer in request (pay now, auth) | Long-running work |
| **Async job/queue** | Email, resize, reports | User needs immediate result with no polling/UX |
| **Webhook inbound** | Provider pushes events | You can poll cheaply and simply |
| **Domain events bus** | Multiple consumers, proven pain | 3-eng modular monolith year-1 |

---

## 3. Working

### Sync checklist

```text
timeout · circuit/fail closed · map errors to AppError · never block forever
```

### Async checklist

```text
idempotent consumer · poison queue strategy · observability correlation
```

### ACL sketch

```ts
// packages/application — do not import Stripe types into domain
function toDomainPayment(stripeEvent: unknown): PaymentResult { /* map */ }
```

Foreign DTOs stop at adapters; domain speaks ubiquitous language.

### Marketplace defaults

| Edge | Pattern |
|------|---------|
| Browser ↔ API | Sync HTTPS + contracts |
| API ↔ Postgres | Sync via port (in-process) |
| API ↔ PSP | Sync charge + async webhooks |
| API ↔ email | Async job |

### Worst vs best

```text
❌ Domain entities with Stripe enums
✅ ACL/adapter maps; domain stays clean
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Double charge on retry | Idempotency keys ([BE-11](../02-backend-hono-bun/BE-11-rate-limits-idempotency.md)) |
| Webhook replay | Verify signature; upsert by event id |
| Chatty sync chains | Collapse or async with UX status |

---

## 5. Professional / CTO

Integration style is an NFR choice ([SA-02](SA-02-nfrs.md)). ADR before introducing a broker. Prefer fewer reliable edges.

**ADR triggers:** first message bus; multi-region event ordering.

---

## Exercises

1. **Dummy:** Sync vs async — one marketplace example each.
2. **Working:** Design PSP charge + webhook with idempotency.
3. **CTO memo:** Why no Kafka in year-1 for this blueprint.

## Related

- [SA-10 Capacity](SA-10-capacity.md) · [SA-11 Fitness](SA-11-evolutionary-fitness.md) · [BE-10 Webhooks](../02-backend-hono-bun/BE-10-uploads-webhooks.md)
