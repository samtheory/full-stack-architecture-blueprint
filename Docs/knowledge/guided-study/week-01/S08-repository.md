# W1 · S08 — Repository

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [repository.md](../../design-patterns/repository.md) |
| Time | 20–25 min |
| Prev | [S07](S07-di.md) |
| Next | [S09-adapter.md](S09-adapter.md) |

## Goal

Persist aggregates behind a **collection-like port** so use cases never speak SQL/dialect.

## 1. Read

Repository page — Dummy, when/when not (no generic `Repository<T>` soup), Hono/domain examples, testing with memory fake.

## 2. Recap

Repository ≠ “one class per table.” Prefer **per aggregate / consistency boundary**.

## 3. Exercise

Name methods for a `ListingsRepository` in ubiquitous language (`listPublishedBySeller`, `save`, …). Cross out any method that is pure SQL jargon (`joinUsersOn…`).

## 4. CTO question

Table-per-repo vs aggregate-per-repo for a marketplace — which fits modular monolith year-1?

## 5. Done when

- [ ] You can fake a repo in a unit test without Docker  
- [ ] Methods sound like domain, not SQL  
- [ ] Progress updated  

## Next

[S09 — Adapter](S09-adapter.md)
