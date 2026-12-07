# W4 · S02 — Event-driven

| Field | Value |
|-------|--------|
| Week | 4 — Domain + edges |
| Band | P1 |
| Knowledge page | [event-driven.md](../../architecture-styles/event-driven.md) |
| Time | 20–25 min |
| Prev | [S01](S01-ddd.md) |
| Next | [S03-outbox.md](S03-outbox.md) |

## Goal

Use async **facts** (events) for side effects between modules — without requiring microservices or Kafka day-1.

## 1. Read

`event-driven.md` — Dummy, when/when not, Hono + worker sketch, failure modes, CTO.

## 2. Recap

Sync command vs async event — one marketplace example each.

## 3. Exercise

After `OrderPlaced`, what should be sync in the request vs async (email, search index, analytics)? Why?

## 4. CTO question

Event bus fashion vs “in-process events + worker queue” for modular monolith year-1?

## 5. Done when

- [ ] You separate money-path sync from side-effect async  
- [ ] You know events ≠ microservices  
- [ ] Progress updated  

## Next

[S03 — Transactional outbox](S03-outbox.md)
