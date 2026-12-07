# SOLID principles

SOLID is five design guidelines for maintainable modular code. None is absolute; each has costs when over-applied.

**Start here for order:** [`../PRIORITY.md`](../PRIORITY.md) § SOLID · full path [`../COURSE.md`](../COURSE.md) Track A · page shape [`../_PAGE-TEMPLATE.md`](../_PAGE-TEMPLATE.md).

## Basic → advanced

| Band | Study order | Outcome |
|------|-------------|---------|
| **P0 Basic** | [00-coupling-cohesion](00-coupling-cohesion.md) → [01-S](01-S.md) → [02-O](02-O.md) → [03-L](03-L.md) → [04-I](04-I.md) → [05-D](05-D.md) | Name pressures; split HTTP / use case / domain / UI |
| **P1 Intermediate** | [DI](../design-patterns/dependency-injection.md) · [Repository](../design-patterns/repository.md) · [Hexagonal](../architecture-styles/hexagonal.md) | Wire ports at composition root |
| **P2 Advanced** | [06-when-solid-hurts](06-when-solid-hurts.md) · [architecture-rules](../architecture-styles/architecture-rules.md) | Stop cargo-cult; enforce only illegal deps |

```mermaid
flowchart LR
  CC[Coupling/cohesion] --> SOLD[S→O→L→I→D]
  SOLD --> DI[DI + Repository]
  DI --> Hurt[When SOLID hurts]
```

## Principle index

| Order | Letter | Principle | Page | Dummy takeaway |
|-------|--------|-----------|------|----------------|
| 00 | — | Coupling & cohesion | [00-coupling-cohesion.md](00-coupling-cohesion.md) | High cohesion, low coupling first |
| 01 | S | Single Responsibility | [01-S.md](01-S.md) | One reason to change per module |
| 02 | O | Open-Closed | [02-O.md](02-O.md) | Extend via new adapters/strategies, not edits |
| 03 | L | Liskov Substitution | [03-L.md](03-L.md) | Adapters must honor the port contract |
| 04 | I | Interface Segregation | [04-I.md](04-I.md) | Small ports (read vs write) |
| 05 | D | Dependency Inversion | [05-D.md](05-D.md) | High-level policy owns the abstractions |
| 06 | — | When SOLID hurts | [06-when-solid-hurts.md](06-when-solid-hurts.md) | Indirection tax vs real need |

Each principle page includes **when to use**, **Hono worst/best**, **React worst/best**, and trade-offs (Dummy → CTO).

**Interview tip:** explain a violation you fixed and the trade-off — not a memorized acronym list.

**Related:** [../design-patterns/dependency-injection.md](../design-patterns/dependency-injection.md) · [../architecture-styles/hexagonal.md](../architecture-styles/hexagonal.md) · [../../tech-space/backend-architecture.md](../../tech-space/backend-architecture.md)
