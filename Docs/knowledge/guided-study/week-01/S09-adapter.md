# W1 · S09 — Adapter

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [adapter.md](../../design-patterns/adapter.md) |
| Time | 20–25 min |
| Prev | [S08](S08-repository.md) |
| Next | Week 1 complete → [`../README.md`](../README.md) · then Week 2 (system shape) |

## Goal

Keep vendor/DB SDKs at the edge: adapter implements the port; domain never imports Stripe/`pg` types.

## 1. Read

Adapter page — Dummy, Stripe/Adyen story, worst leak of vendor types into domain, CTO placement under `packages/`.

## 2. Recap

Adapter vs ACL: adapter makes interfaces fit; ACL also protects **language**. Often one module does both.

## 3. Exercise

`PaymentPort.charge(Money): Promise<PaymentResult>`. List what the Stripe adapter may import vs what `packages/domain` may import. Sketch the folder: `packages/payments/stripe/…`.

## 4. CTO question

Second PSP arrives — do you edit use cases or add `packages/payments/adyen`? Tie to OCP (S03).

## 5. Done when

- [ ] Vendor types stop at the adapter  
- [ ] You can explain adapter + repository + DI as one story  
- [ ] Week 1 progress all complete in [`../../STUDY-PROGRESS.md`](../../STUDY-PROGRESS.md)  

## Next

Week 2 sessions (Layered → … → Monorepo) — say **`next`** after Week 1 or ask to **generate Week 2 guided sessions**.
