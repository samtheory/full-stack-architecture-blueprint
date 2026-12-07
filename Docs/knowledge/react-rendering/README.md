# React rendering model

This repo teaches the **modern** React model by default: function components, hooks, concurrent rendering ideas, and (in Next.js) Server vs Client Components.

**Study order:** [`../PRIORITY.md`](../PRIORITY.md) § React · [`../COURSE.md`](../COURSE.md) Track D. Pages follow **Dummy → CTO** ([`../_PAGE-TEMPLATE.md`](../_PAGE-TEMPLATE.md)).

## Basic → advanced

| Band | Page | Outcome |
|------|------|---------|
| **P0 Basic** | [modern-lifecycle.md](modern-lifecycle.md) | Render → commit → effects; RSC vs client |
| **P0 Basic** | [state-and-rerenders.md](state-and-rerenders.md) | Where state lives; what re-renders |
| **P1 Intermediate** | [effects-and-sync.md](effects-and-sync.md) | Effects only for external sync; cleanup / races |
| **P1 Intermediate** | [data-fetching-suspense.md](data-fetching-suspense.md) | RSC default; Query for islands; Suspense boundaries |
| **P2 Advanced** | [concurrent-transitions.md](concurrent-transitions.md) | `startTransition` / deferred values for INP |
| **P2 Reference** | [legacy-class-lifecycle.md](legacy-class-lifecycle.md) | **Comparison only** — not for new code |

```mermaid
flowchart LR
  Modern[Modern lifecycle] --> State[State and rerenders]
  State --> Effects[Effects and sync]
  Effects --> Fetch[Data fetching Suspense]
  Fetch --> Concurrent[Transitions]
```

Do not start new examples with class components unless the lesson is historical comparison.

**Course links:** [FE-01](../../course/03-frontend-react-next/FE-01-react-mental-model.md) · [FE-05](../../course/03-frontend-react-next/FE-05-rsc-client.md) · [FE-08](../../course/03-frontend-react-next/FE-08-performance.md)
