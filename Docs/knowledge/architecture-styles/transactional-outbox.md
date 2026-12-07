# Transactional outbox

## One-line definition

Write the **business row and an “outbox” message in the same DB transaction**, then a relay publishes to the bus/queue. Avoids dual-write lies (DB committed, event lost — or the reverse).

## Problem it solves

`saveOrder()` then `publish(OrderPlaced)` is two systems. Either can fail. Outbox makes “state + intent to notify” atomic.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart LR
  UC[Use case] --> TX[(Same transaction)]
  TX --> Orders[orders table]
  TX --> Outbox[outbox table]
  Relay[Relay worker] --> Outbox
  Relay --> Bus[Queue / webhook consumers]
```

**Why it exists:** reliable side effects without distributed transactions.

---

## 2. When to use / when not

| Use when | Avoid when |
|----------|------------|
| Domain events must not vanish after commit | Sync-only, no consumers yet |
| Email/search/PSP webhooks depend on “it happened” | You can accept rare lost notifications |
| Moving toward event-driven modules | Single process in-memory demo |

**Fit:** Hono modular monolith with workers ([event-driven](event-driven.md)). Not required on day-1 Todo.

---

## Frontend, backend, or both?

Backend/persistence pattern. React only sees eventual consistency (UI may poll or refresh).

---

## 3. Working — folders

```text
packages/application/.../place-order.ts
packages/db/.../outbox.ts          # insert in same UoW
apps/api or apps/worker/.../relay  # publish + mark sent
```

### Worst vs best

```ts
// ❌
await repo.save(order);
await bus.publish({ type: "OrderPlaced", id: order.id }); // can lose/dupe independently

// ✅
await uow.transaction(async (tx) => {
  await orders.save(order, tx);
  await outbox.add({ type: "OrderPlaced", payload: {...} }, tx);
});
// relay: SELECT … FOR UPDATE SKIP LOCKED → publish → mark processed
```

---

## 4. Rich — seams & failures

| Failure | Mitigation |
|---------|------------|
| Relay down | Rows wait; alert on lag |
| Publish succeeds, mark fails | At-least-once → consumers idempotent |
| Poison message | Dead-letter + operator path |
| Huge payloads | Store id + fetch, or object storage pointer |

**Tests:** unit use case with fake UoW; integration that commit implies outbox row.

---

## 5. Professional / CTO

Outbox is **cheap reliability** compared to 2PC. Cost: worker, schema, monitoring lag. Prefer before Kafka fashion.

**ADR triggers:** first durable domain event; choosing outbox vs listen-to-table vs Change Data Capture.

**Automate:** metric `outbox_oldest_age_seconds`; alert when &gt; threshold.

---

## Related

- [event-driven](event-driven.md) · [cqrs](cqrs.md) · [unit-of-work](../design-patterns/unit-of-work.md) · [SA-09](../../course/01-system-architecture/SA-09-integration-patterns.md)

## Where in this repo

**P1** in [`../PRIORITY.md`](../PRIORITY.md). Pair with workers course [BE-08](../../course/02-backend-hono-bun/BE-08-workers-queues.md).
