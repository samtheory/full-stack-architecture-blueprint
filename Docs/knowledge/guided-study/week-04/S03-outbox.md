# W4 · S03 — Transactional outbox

| Field | Value |
|-------|--------|
| Week | 4 — Domain + edges |
| Band | P1 |
| Knowledge page | [transactional-outbox.md](../../architecture-styles/transactional-outbox.md) |
| Time | 20 min |
| Prev | [S02](S02-event-driven.md) |
| Next | [S04-cqrs.md](S04-cqrs.md) |

## Goal

Make “business write + intent to notify” **atomic** — avoid dual-write lies (DB ok, event lost).

## 1. Read

`transactional-outbox.md` — Dummy (same TX), when/when not, worst dual publish, relay worker, CTO.

## 2. Recap

```text
save order + outbox row  →  same transaction
relay worker             →  publish → mark sent
```

## 3. Exercise

Why is `await repo.save(order); await bus.publish(...)` unsafe? How do consumers stay safe with at-least-once delivery?

## 4. CTO question

Outbox vs “just call Stripe then email” — when do you fund the worker?

## 5. Done when

- [ ] You can explain dual-write risk  
- [ ] You know relay + idempotent consumers  
- [ ] Progress updated  

## Next

[S04 — CQRS](S04-cqrs.md)
