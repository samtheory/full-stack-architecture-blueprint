# Unit of Work

## What it is

A **Unit of Work** tracks a business transaction across one or more repositories/adapters and **commits or rolls back together**. Callers don’t sprinkle `BEGIN`/`COMMIT` in use cases ad hoc.

## توضیح فارسی

**Unit of Work** مرز تراکنش را مشخص می‌کند: چند ذخیره/به‌روزرسانی در یک commit اتمی انجام می‌شوند. برای سفارش+آیتم‌ها یا سفارش+outbox ضروری است.

## 1. Dummy — one diagram + one sentence

```mermaid
flowchart LR
  UC[placeOrder] --> UoW[Unit of Work]
  UoW --> O[OrdersRepo]
  UoW --> I[ItemsRepo]
  UoW --> X[Outbox]
  UoW -->|commit / rollback| DB[(Engine)]
```

**Why:** either the whole marketplace write succeeds or nothing does.

---

## 2. When / when not · Good · Bad

### When to use

- Multiple aggregates/tables in one user action
- Outbox row must share the order transaction
- Explicit isolation needs ([DB-07](../../course/04-data-stores/DB-07-transactions-isolation.md))

### When not

- Single-row update with no siblings
- Cross-service distributed TX (use saga/outbox instead)

### Good

- UoW owned at application edge; adapters accept `tx` handle
- One UoW per use-case request

### Bad

- Open transaction across HTTP await to Stripe
- God UoW shared as process singleton with ambient state

---

## 3. Working — Hono / React

```ts
// ❌
await orders.save(order);
await items.saveAll(lines); // partial failure possible

// ✅
await uow.run(async (tx) => {
  await orders.save(order, tx);
  await items.saveAll(lines, tx);
  await outbox.add(event, tx);
});
```

React: optimistic UI still needs server UoW for truth; client “transaction” is UX only.

---

## 4. Rich — edge cases · testing

| Edge | Practice |
|------|----------|
| Long external I/O | Do vendor calls **outside** DB TX; persist intent first |
| Nested UoW | Prefer one outer boundary |
| Adapter differences | Contract tests per driver ([DB-08](../../course/04-data-stores/DB-08-port-adapters.md)) |

**Seam:** fake in-memory UoW for use-case tests.

---

## 5. CTO — overuse · placement

Overuse: wrapping every read. Placement: `packages/application` API + `packages/db` implementation.

**ADR triggers:** first multi-table write; outbox introduction.

---

## Related

- [repository](repository.md) · [transactional-outbox](../architecture-styles/transactional-outbox.md) · [dependency-injection](dependency-injection.md)

## Where in this repo

**P1** in [`../PRIORITY.md`](../PRIORITY.md).
