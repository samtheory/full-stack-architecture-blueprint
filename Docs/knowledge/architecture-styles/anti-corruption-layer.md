# Anti-corruption layer (ACL)

## One-line definition

An **ACL** translates a foreign model (PSP, legacy ERP, partner API) into **your** ubiquitous language so outside concepts never leak into domain/application code.

## Problem it solves

Stripe enums, partner JSON, and legacy table names creep into entities. Then you cannot change vendors or evolve language without rewriting the core.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart LR
  Foreign[Stripe / legacy DTO] --> ACL[Anti-corruption layer]
  ACL --> Domain[PaymentResult / Money]
  Domain --> UC[Use cases]
```

**Why it exists:** your marketplace speaks “Listing” and “Payout”, not vendor jargon.

---

## 2. When to use / when not

| Use when | Skip when |
|----------|-----------|
| External system with different language | Trivial one-field mapping you’ll delete next week |
| Multi-vendor (Stripe vs Adyen) | Internal package you own end-to-end |
| Legacy DB you can’t rename yet | Passing through a BFF DTO to UI only (still map at edge) |

---

## Frontend, backend, or both?

Primarily backend adapters. Frontend should consume **contracts** (`packages/contracts`), not raw PSP shapes.

---

## 3. Working — monorepo placement

```text
packages/application/.../ports.ts          # domain-facing
packages/db or packages/payments/stripe/   # ACL + SDK
apps/api/.../routes                        # never import stripe types into domain
```

### Worst vs best

```ts
// ❌ Domain entity holds Stripe.PaymentIntentStatus
// ✅
function toDomainPayment(event: Stripe.Event): PaymentResult {
  /* map status → domain union */
}
```

---

## 4. Rich — ACL vs Adapter vs Facade

| Idea | Job |
|------|-----|
| Adapter | Make an interface fit a port |
| ACL | Protect domain language/model from foreign one |
| Facade | Simplify a subsystem API for callers |

Often one module is **adapter + ACL** together.

**Failures:** half-mapped fields; leaking nullability; using foreign IDs as aggregate identity without a translation table.

---

## 5. Professional / CTO

ACL cost is **mapping code + tests**; payoff is vendor mobility and clearer domain. Mandatory for payments and major partners.

**ADR triggers:** second PSP; importing a legacy bounded context.

---

## Related

- [hexagonal](hexagonal.md) · [adapter](../design-patterns/adapter.md) · [DDD](domain-driven-design.md) · [SA-09](../../course/01-system-architecture/SA-09-integration-patterns.md)

## Where in this repo

**P1** in [`../PRIORITY.md`](../PRIORITY.md).
