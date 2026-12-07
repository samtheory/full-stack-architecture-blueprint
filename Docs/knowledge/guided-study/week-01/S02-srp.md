# W1 · S02 — Single Responsibility (SRP)

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [01-S.md](../../solid/01-S.md) |
| Time | 20–25 min |
| Prev | [S01](S01-coupling-cohesion.md) |
| Next | [S03-ocp.md](S03-ocp.md) |

## Goal

Split a god handler into **HTTP / use case / domain / port** by *reason to change*, not line count.

## 1. Read

`01-S.md` — Dummy, when/when not, Hono worst→best (at least through the use-case example). Skim React section.

## 2. Recap

Fill: Route changes when __ · Domain changes when __ · Use case changes when __.

## 3. Exercise

From the worst `POST /todos` snippet on the page, list **four reasons to change** that were tangled. Map each to a module in this monorepo (`apps/api` route, `packages/application`, `packages/domain`, `packages/db`).

## 4. CTO question

Would you split a 15-line helper used in one place “for SRP”? Yes/No + why.

## 5. Done when

- [ ] “One reason to change” ≠ “one function”  
- [ ] You can point at SRP smell in a mixed route  
- [ ] Progress: Coupling + SRP complete  

## Next

[S03 — OCP](S03-ocp.md) ← **you are here next**
