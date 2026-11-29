# FD-08 — Complexity: essential vs accidental

| Field | Value |
|-------|--------|
| Category | 00-foundations |
| Status | `complete` |
| Stack | Essential vs accidental · coupling · cognitive load |
| Prereqs | [FD-07](FD-07-reading-codebases-graphify.md) · [SA-01](../01-system-architecture/SA-01-what-architecture-is.md) helpful |
| Related Docs | [`../../knowledge/architecture-styles/architecture-rules.md`](../../knowledge/architecture-styles/architecture-rules.md) · [CTO-02 Strategy](../12-cto-executive/CTO-02-tech-strategy.md) |

## Learning outcomes

- Separate **essential** complexity (the problem) from **accidental** (our choices).
- Spot accidental complexity: extra services, frameworks, indirection without payoff.
- Prefer designs that cut accidental load while respecting essential marketplace rules.
- Use “complexity budget” language in reviews and ADRs.

---

## 1. Dummy

Listings having prices in two languages is **essential**. A service mesh for three engineers is usually **accidental**.

```mermaid
flowchart LR
  Problem[Marketplace rules] --> Essential
  Choices[Tools / org / fashion] --> Accidental
  Essential --> Must[Must pay somehow]
  Accidental --> Cut[Can remove / defer]
```

**Why it exists:** seniors remove accidental complexity; juniors often add it.

---

## 2. When to use / when not

| Challenge complexity when | Accept complexity when |
|---------------------------|------------------------|
| New layer without a measured pain | Essential domain rules |
| Second database “for fun” | Compliance you actually owe |
| Microservice before modular monolith pain | Clear team/scale trigger |

---

## 3. Working

### Marketplace examples

| Essential | Accidental (year-1) |
|-----------|---------------------|
| Authz on listings | Custom orchestrator |
| Money/idempotency | Multi-cloud |
| Expand/contract migrations | Premature CQRS everywhere |
| FA+EN content rules | 12 frontend state libraries |

### Review question

```text
What essential problem does this solve?
What accidental cost does it add (ops, hiring, cogn. load)?
What’s the revisit trigger if we defer?
```

### Worst vs best

```text
❌ Complexity as résumé
✅ Complexity earned by metrics / org reality ([SA-10](../01-system-architecture/SA-10-capacity.md))
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| “Clean” over-abstract ports | Deep modules; few seams ([architecture-rules](../../knowledge/architecture-styles/architecture-rules.md)) |
| Distributed monolith | Modular monolith first |
| Doc/process bloat | Docs as product ([FD-09](FD-09-docs-as-product.md)) — short ADRs |

---

## 5. Professional / CTO

Strategy non-goals are **complexity firewalls** ([CTO-02](../12-cto-executive/CTO-02-tech-strategy.md)). Board story: we spend complexity on trust and money paths, not fashion.

---

## Exercises

1. **Dummy:** Essential vs accidental — one line each.
2. **Working:** Label three items in a “add Kafka” proposal.
3. **CTO memo:** One accidental complexity you’ll forbid in year-1.

## Related

- [SA-01 Architecture](../01-system-architecture/SA-01-what-architecture-is.md) · [CTO-02 Strategy](../12-cto-executive/CTO-02-tech-strategy.md) · [FD-09 Docs](FD-09-docs-as-product.md)
