# W2 · S03 — Hexagonal (ports & adapters)

| Field | Value |
|-------|--------|
| Week | 2 — System shape |
| Band | P0 |
| Knowledge page | [hexagonal.md](../../architecture-styles/hexagonal.md) |
| Time | 20–25 min |
| Prev | [S02](S02-vertical-slice.md) |
| Next | [S04-modular-monolith.md](S04-modular-monolith.md) |

## Goal

Keep domain/application in the **center**; HTTP/UI drive in; DB/vendors are driven adapters behind ports — ties Week 1 DIP/Repository/Adapter together as a *style*.

## 1. Read

`hexagonal.md` — Dummy hexagon, when/when not, folder map for this monorepo, testing seams, CTO.

## 2. Recap

```mermaid
flowchart LR
  UI[Web] --> CORE[Domain + use cases + ports]
  HTTP[Hono] --> CORE
  CORE --> DB[(Adapter)]
  CORE --> PAY[PSP adapter]
```

Driving vs driven — one sentence each.

## 3. Exercise

Map Week 1 ideas onto the hexagon:

| Week 1 | Hexagonal role |
|--------|----------------|
| Port | ? |
| Adapter | ? |
| Composition root | ? |
| Use case | ? |

Where do Stripe types stop?

## 4. CTO question

Full hexagonal everywhere day-1 vs “hexagonal at persistence + HTTP edges only” inside a modular monolith — which for 3 eng?

## 5. Done when

- [ ] You can draw driving vs driven  
- [ ] You connect ports/adapters to multi-DB story  
- [ ] Progress updated  

## Next

[S04 — Modular monolith](S04-modular-monolith.md)
