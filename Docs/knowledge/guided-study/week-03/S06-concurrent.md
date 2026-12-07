# W3 · S06 — Concurrent transitions

| Field | Value |
|-------|--------|
| Week | 3 — Frontend + React |
| Band | P2 |
| Knowledge page | [concurrent-transitions.md](../../react-rendering/concurrent-transitions.md) |
| Time | 20 min |
| Prev | [S05](S05-data-fetching.md) |
| Next | Week 3 complete → Week 4 (domain + edges) — say `next` to generate |

## Goal

Keep input **urgent**; mark heavy UI updates as **transitions** / deferred so search feels snappy.

## 1. Read

`concurrent-transitions.md` — Dummy, when/when not, `useTransition` / `useDeferredValue` sketch, pitfalls, CTO.

## 2. Recap

Urgent vs transitional update — one example each for marketplace search.

## 3. Exercise

Typing in listing search filters 5k client rows. Where does `startTransition` or `useDeferredValue` help? When should you filter on the **server** instead?

## 4. CTO question

Mandate transitions on every navigation — overkill? When do you adopt only after INP evidence?

## 5. Done when

- [ ] You know concurrent features aren’t a cache  
- [ ] Week 3 story: FSD + modern React + state + effects + fetch + concurrent  
- [ ] Progress: Week 3 all complete  

## Next

Say **`next`** → generate **Week 4** (DDD → Events → Outbox → CQRS → ACL → Circuit breaker → Rules).
