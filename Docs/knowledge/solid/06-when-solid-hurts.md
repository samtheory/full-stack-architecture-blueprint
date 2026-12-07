# When SOLID hurts (advanced)

## One-line definition

SOLID reduces accidental complexity **until** over-application creates indirection tax, premature abstractions, and unreadable call graphs. Senior judgment is knowing when to stop.

## Problem it solves

Teams ship “clean” architectures that are harder to change than the messy code they replaced — because every feature needs five files and three interfaces for one idea.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart LR
  Pain[Change pain] --> SOLID[Apply SOLID]
  SOLID --> Better[Clearer boundaries]
  SOLID --> Over[Interface zoo]
  Better --> Ship[Ship faster]
  Over --> Slow[Navigate forever]
```

**Why it exists:** principles without product context become religion.

---

## 2. When to use / when not

| Keep pushing SOLID when | Pull back when |
|-------------------------|----------------|
| Real multi-adapter need (DB/PSP) | Single throwaway script |
| Tests can’t run without infra | You invent ports “for the future” |
| Modules change for mixed reasons | One-implementation interfaces everywhere |

---

## 3. Working — smells of over-SOLID

| Smell | Cheaper move |
|-------|----------------|
| `IListingService` with one impl forever | Concrete use-case function until second impl |
| Repository for every table | Repository per aggregate / consistency boundary |
| Strategy for two `if`s | Keep the `if` until a third variant |
| DIP + DI framework day-1 | Manual `createApp(deps)` |

### Worst vs best

```ts
// ❌ Premature: interface + factory + DI container for one Postgres path
// ✅ Port when you have (or will ship) a second adapter / fake for tests
```

---

## 4. Rich — trade-off table

| Principle | Underuse cost | Overuse cost |
|-----------|---------------|--------------|
| SRP | God modules | File explosion |
| OCP | Edit cascades | Abstraction maze |
| LSP | Broken adapters | Useless hierarchy |
| ISP | Fat ports | Micropports noise |
| DIP | Infra leak | Indirection tax |

**Test:** can a new engineer find the happy path in &lt;10 minutes? If not, simplify.

---

## 5. Professional / CTO

Architecture fitness should ban **illegal dependencies**, not mandate **maximum abstractions**. Budget interfaces like product features. Review “SOLID refactors” for delivery impact.

**ADR triggers:** introducing a DI container; mandating interface-per-class.

---

## Related

- [00-coupling-cohesion](00-coupling-cohesion.md) · [05-D](05-D.md) · [hexagonal](../architecture-styles/hexagonal.md) · [PRIORITY](../PRIORITY.md)

## Where in this repo

**P2** after Track A. Pair with [architecture-rules](../architecture-styles/architecture-rules.md).
