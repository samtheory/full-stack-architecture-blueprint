# W4 · S06 — Circuit breaker

| Field | Value |
|-------|--------|
| Week | 4 — Domain + edges |
| Band | P1 |
| Knowledge page | [circuit-breaker.md](../../design-patterns/circuit-breaker.md) |
| Time | 15–20 min |
| Prev | [S05](S05-acl.md) |
| Next | [S07-architecture-rules.md](S07-architecture-rules.md) |

## Goal

Fail fast when a dependency is unhealthy — protect your API/workers from cascading timeouts.

## 1. Read

`circuit-breaker.md` — state diagram, when/when not, wrap driven adapters, CTO.

## 2. Recap

Closed → Open → Half-open — what triggers each?

## 3. Exercise

Where do you put the breaker: domain, use case, or Stripe adapter? What UX does Next show when payments are open-circuit?

## 4. CTO question

Timeouts first vs breaker day-1 — which for year-1 marketplace?

## 5. Done when

- [ ] Breaker is per dependency at the edge  
- [ ] You know it needs alerts/runbooks  
- [ ] Progress updated  

## Next

[S07 — Architecture rules](S07-architecture-rules.md)
