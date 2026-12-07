# W2 · S02 — Vertical slice

| Field | Value |
|-------|--------|
| Week | 2 — System shape |
| Band | P0 |
| Knowledge page | [vertical-slice.md](../../architecture-styles/vertical-slice.md) |
| Time | 20–25 min |
| Prev | [S01](S01-layered.md) |
| Next | [S03-hexagonal.md](S03-hexagonal.md) |

## Goal

Organize by **feature use case end-to-end** so a change to “create listing” lives together — not scattered across layer folders only.

## 1. Read

`vertical-slice.md` — Dummy, core rules, folder sketch, relation to layered/hexagonal, CTO.

## 2. Recap

Horizontal layers = kind of work. Vertical slice = one user outcome through UI → API → DB.

## 3. Exercise

For “seller creates listing,” list the thin end-to-end pieces you’d ship in **one** slice (Next form, Hono route, use case, port, adapter). What do you **defer** to a follow-up ticket?

Also skim course [PD-04](../../../course/10-product-delivery/PD-04-vertical-slices.md) checklist if useful.

## 4. CTO question

Why does “build all repositories first” fight vertical slices?

## 5. Done when

- [ ] You can contrast layered vs slice organization  
- [ ] You sketched one marketplace slice  
- [ ] Progress updated  

## Next

[S03 — Hexagonal](S03-hexagonal.md)
