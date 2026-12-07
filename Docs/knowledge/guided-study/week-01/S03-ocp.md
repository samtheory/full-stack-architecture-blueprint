# W1 · S03 — Open-Closed (OCP)

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [02-O.md](../../solid/02-O.md) |
| Time | 20–25 min |
| Prev | [S02](S02-srp.md) |
| Next | [S04-lsp.md](S04-lsp.md) |

## Goal

Extend behavior with a **new adapter/strategy**, without editing the stable use case every time a vendor appears.

## 1. Read

`02-O.md` — Dummy diagram, when/when not (especially “second real variant”), Hono worst `if (driver)` vs port + adapters, skim React variants.

## 2. Recap

```mermaid
flowchart LR
  UC[Use case] --> Port[?]
  Port --> A[?]
  Port --> B[?]
```

Fill the `?` for marketplace payments (Stripe / Adyen).

## 3. Exercise

You have `createListing` saving via libSQL only. Product wants Postgres next month.

1. What stays **closed for modification**?  
2. What new file do you add (**open for extension**)?  
3. Where does `DATABASE_DRIVER` get chosen? (hint: composition root, not the use case)

Rewrite this smell in one sentence: “add MariaDB by editing `createTodo`’s if/else again.”

## 4. CTO question

Day-1 Todo app, one DB forever for 6 months — do you invent `TodoRepository` + three empty adapters now, or wait for the second driver? (Rule of thumb on the page.)

## 5. Done when

- [ ] You can explain open-for-extension / closed-for-modification with ports  
- [ ] You know: extension point at the **second** real variant  
- [ ] Progress: OCP marked done  

## Next

[S04 — LSP](S04-lsp.md)
