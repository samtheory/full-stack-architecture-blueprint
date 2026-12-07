# W2 · S05 — Monorepo

| Field | Value |
|-------|--------|
| Week | 2 — System shape |
| Band | P0 |
| Knowledge page | [monorepo.md](../../architecture-styles/monorepo.md) |
| Time | 20–25 min |
| Prev | [S04](S04-modular-monolith.md) |
| Next | Week 2 complete → Week 3 (FSD + React) — say `next` to generate |

## Goal

Place **apps vs packages** correctly: deployable shells in `apps/`, shared domain/contracts/ui in `packages/`, boundaries enforced.

## 1. Read

`monorepo.md` — Dummy, pnpm/Turborepo fit, dependency direction, when not (mega-repo chaos), CTO.

## 2. Recap

```text
apps/web, apps/api, apps/mobile  →  shells
packages/domain, application, contracts, ui, db  →  shared kernels
```

## 3. Exercise

Where does each live?

| Thing | apps/ or packages/ |
|-------|---------------------|
| Next.js App Router pages | |
| Hono `createApp` | |
| Zod listing DTO | |
| `ListingsRepository` port | |
| Postgres adapter | |
| Button primitive | |

## 4. CTO question

One git repo with clear packages vs many repos day-1 for a 3-eng team — which and why for this blueprint?

## 5. Done when

- [ ] You can place apps vs packages without hesitation  
- [ ] Week 2 story: Layered + slices + hexagonal edges + modular monolith **in** a monorepo  
- [ ] Progress: Week 2 all complete  

## Next

Say **`next`** → generate **Week 3** guided sessions (FSD → React path).
