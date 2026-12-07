# W2 · S04 — Modular monolith

| Field | Value |
|-------|--------|
| Week | 2 — System shape |
| Band | P0 |
| Knowledge page | [modular-monolith.md](../../architecture-styles/modular-monolith.md) |
| Time | 20–25 min |
| Prev | [S03](S03-hexagonal.md) |
| Next | [S05-monorepo.md](S05-monorepo.md) |

## Goal

One **deployable**, strong **business module** boundaries, in-process calls — this blueprint’s year-1 default (not microservices).

## 1. Read

`modular-monolith.md` — Dummy, module rules, vs microservices cost, when to extract later, CTO.

## 2. Recap

Modular monolith ≠ big ball of mud. Modules own features; one process/deploy unless proven otherwise.

## 3. Exercise

Name 3–4 modules for a marketplace (e.g. catalog, ordering, identity, payments). For each: what must **not** import what?

Contrast in one line: modular monolith vs microservices (deploy + data).

## 4. CTO question

When would you reject microservices for this monorepo’s teaching stance even if an investor asks for them?

## 5. Done when

- [ ] You can defend modular monolith as year-1 default  
- [ ] You listed module boundaries  
- [ ] Progress updated  

## Next

[S05 — Monorepo](S05-monorepo.md)
