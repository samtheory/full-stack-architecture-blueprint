# FD-04 — Async: promises, concurrency mental model

| Field | Value |
|-------|--------|
| Category | 00-foundations |
| Status | `complete` |
| Stack | Promises · async/await · event loop · concurrency vs parallelism |
| Prereqs | [FD-01](FD-01-how-computers-run-code.md) · [FD-03](FD-03-typescript.md) helpful |
| Related Docs | [BE-08 Jobs](../02-backend-hono-bun/BE-08-background-jobs.md) · [BE-11 Idempotency](../02-backend-hono-bun/BE-11-rate-limits-idempotency.md) · [FE-03 Data fetching](../03-frontend-react-next/FE-03-data-fetching.md) |

## Learning outcomes

- Distinguish **concurrency** (many tasks in flight) from **parallelism** (many CPUs).
- Use **async/await** as structured promises — and know what still blocks the loop.
- Reason about overlapping I/O in Hono handlers and React data fetching.
- Avoid classic traps: unhandled rejections, sequential awaits that should be parallel.

---

## 1. Dummy

While Postgres thinks, your process can start other work — **async I/O** is waiting without freezing the process forever.

```mermaid
sequenceDiagram
  participant H as Handler
  participant L as Event loop
  participant DB as Postgres
  H->>L: await db.query
  L->>DB: start I/O
  Note over L: serve other work
  DB-->>L: result
  L-->>H: resume
```

**Why it exists:** APIs are I/O-bound; blocking the loop kills throughput.

---

## 2. When to use / when not

| Prefer async I/O when | Prefer sync / workers when |
|-----------------------|----------------------------|
| DB, HTTP, files | Tiny CPU scripts |
| Many concurrent requests | Heavy CPU (image/video) — offload |

---

## 3. Working

### Promise mental model

```ts
const listing = await listings.get(id); // suspend until I/O done
const [a, b] = await Promise.all([listings.get(1), listings.get(2)]); // overlap
```

### Concurrency vs parallelism

| Term | Meaning |
|------|---------|
| Concurrency | Many logical tasks interleaved (one loop) |
| Parallelism | Truly simultaneous on multiple cores |

Node/Bun: great concurrent I/O; CPU-heavy work still needs care.

### Hono handler anti-pattern

```ts
// ❌ slow: sequential when independent
await db.getUser(id);
await db.getListing(listingId);
// ✅
await Promise.all([db.getUser(id), db.getListing(listingId)]);
```

### Worst vs best

```text
❌ swallow errors in empty catch
✅ await + typed errors; never floating promises on critical paths
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Unhandled rejection crashes | `await` or `.catch`; process handlers |
| Await in tight loop for N ids | Batch query or bounded pool |
| Race on shared mutable state | Prefer request-scoped data; careful caches |

Idempotency matters when clients retry ([BE-11](../02-backend-hono-bun/BE-11-rate-limits-idempotency.md)).

---

## 5. Professional / CTO

Async is not a silver bullet — **backpressure** (pools, queues) prevents melting Postgres. Workers for slow jobs ([BE-08](../02-backend-hono-bun/BE-08-background-jobs.md)).

---

## Exercises

1. **Dummy:** Concurrency vs parallelism in one line each.
2. **Working:** Rewrite two independent awaits with `Promise.all`.
3. **CTO memo:** When to introduce a job queue for marketplace image processing.

## Related

- [FD-01 Processes](FD-01-how-computers-run-code.md) · [FD-06 Debugging](FD-06-debugging.md) · [BE-08 Jobs](../02-backend-hono-bun/BE-08-background-jobs.md)
