# W4 · S05 — Anti-corruption layer

| Field | Value |
|-------|--------|
| Week | 4 — Domain + edges |
| Band | P1 |
| Knowledge page | [anti-corruption-layer.md](../../architecture-styles/anti-corruption-layer.md) |
| Time | 15–20 min |
| Prev | [S04](S04-cqrs.md) |
| Next | [S06-circuit-breaker.md](S06-circuit-breaker.md) |

## Goal

Keep foreign models (Stripe, legacy ERP) out of the domain — map at the edge into ubiquitous language.

## 1. Read

`anti-corruption-layer.md` — Dummy, vs Adapter/Facade, when/when not, monorepo placement, CTO.

## 2. Recap

ACL protects **language/model**. Adapter makes interfaces fit. Often one module does both.

## 3. Exercise

Stripe `PaymentIntent.status` must not appear on a domain entity. Sketch `toDomainPayment(event)` → `PaymentResult`. Where does the file live?

## 4. CTO question

Second PSP — is ACL mandatory? Why?

## 5. Done when

- [ ] Vendor jargon stops at the edge  
- [ ] You can contrast ACL vs Adapter  
- [ ] Progress updated  

## Next

[S06 — Circuit breaker](S06-circuit-breaker.md)
