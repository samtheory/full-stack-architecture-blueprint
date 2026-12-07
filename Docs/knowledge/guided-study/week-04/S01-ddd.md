# W4 · S01 — Domain-Driven Design (skim)

| Field | Value |
|-------|--------|
| Week | 4 — Domain + edges |
| Band | P1 |
| Knowledge page | [domain-driven-design.md](../../architecture-styles/domain-driven-design.md) |
| Time | 25 min |
| Prev | [W3 S06 Concurrent](../week-03/S06-concurrent.md) |
| Next | [S02-event-driven.md](S02-event-driven.md) |

## Goal

Use DDD **where complexity pays**: bounded contexts, ubiquitous language, aggregates — not as a deployment excuse or ceremony for a Todo.

## 1. Read

`domain-driven-design.md` — Dummy contexts, when/when not (especially “when not”), tactical bits (aggregate/events), CTO cost. Skim deep folders; focus on judgment.

## 2. Recap

Bounded context = … · Ubiquitous language = … · Aggregate = …

## 3. Exercise

Name 2–3 bounded contexts for the marketplace. For “Listing” vs “Order”: which words must not leak across the boundary? When would you **not** introduce full DDD yet?

## 4. CTO question

DDD everywhere vs modular monolith + DDD only in ordering/payments — which year-1?

## 5. Done when

- [ ] You can explain context ≠ microservice  
- [ ] You know when to defer tactical DDD  
- [ ] Progress updated  

## Next

[S02 — Event-driven](S02-event-driven.md)
