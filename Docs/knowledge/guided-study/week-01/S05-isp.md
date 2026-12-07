# W1 · S05 — Interface Segregation (ISP)

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [04-I.md](../../solid/04-I.md) |
| Time | 15–20 min |
| Prev | [S04](S04-lsp.md) |
| Next | [S06-dip.md](S06-dip.md) |

## Goal

Prefer **small ports** (e.g. read vs write) so callers don’t depend on methods they never use.

## 1. Read

`04-I.md` — fat interface smell, read/write split, React props analogy.

## 2. Recap

Fat port = one interface with list/get/add/delete/adminPurge/exportCsv… Why does that hurt a query-only use case?

## 3. Exercise

Split this into two ports for marketplace:

```ts
interface Listings {
  get(id: string): Promise<Listing>;
  list(q: Query): Promise<Listing[]>;
  create(input: Create): Promise<Listing>;
  publish(id: string): Promise<void>;
  adminHardDelete(id: string): Promise<void>;
}
```

Name them (e.g. `ListingsReader` / `ListingsWriter` / `ListingsAdmin`) and say which use cases depend on which.

## 4. CTO question

When is one slightly fatter repository OK vs micropports that confuse the team?

## 5. Done when

- [ ] You can spot a fat port  
- [ ] You proposed a sensible split for listings  
- [ ] Progress updated  

## Next

[S06 — DIP](S06-dip.md)
