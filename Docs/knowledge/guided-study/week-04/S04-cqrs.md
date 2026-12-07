# W4 · S04 — CQRS (logical first)

| Field | Value |
|-------|--------|
| Week | 4 — Domain + edges |
| Band | P1 |
| Knowledge page | [cqrs.md](../../architecture-styles/cqrs.md) |
| Time | 20–25 min |
| Prev | [S03](S03-outbox.md) |
| Next | [S05-acl.md](S05-acl.md) |

## Goal

Separate **commands** (writes) from **queries** (reads) *logically* before splitting databases/services.

## 1. Read

`cqrs.md` — Dummy, when/when not, logical vs physical CQRS, anti-patterns (ES by default), CTO.

## 2. Recap

Logical CQRS = different models/handlers, maybe same DB. Physical CQRS = separate read store — cost?

## 3. Exercise

`PlaceOrder` command vs `ListSellerOrders` query — what differs in validation, transactions, and response shape? Would you split DBs year-1?

## 4. CTO question

When does physical CQRS become worth the sync lag and dual-schema tax?

## 5. Done when

- [ ] Logical before physical is your default  
- [ ] You don’t equate CQRS with event sourcing  
- [ ] Progress updated  

## Next

[S05 — ACL](S05-acl.md)
