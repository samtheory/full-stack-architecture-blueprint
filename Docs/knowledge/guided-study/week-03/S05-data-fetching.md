# W3 · S05 — Data fetching & Suspense

| Field | Value |
|-------|--------|
| Week | 3 — Frontend + React |
| Band | P1 |
| Knowledge page | [data-fetching-suspense.md](../../react-rendering/data-fetching-suspense.md) |
| Time | 20–25 min |
| Prev | [S04](S04-effects-sync.md) |
| Next | [S06-concurrent.md](S06-concurrent.md) |

## Goal

Default **RSC/server reads** to Hono; client Query for interactive islands; Suspense around slow islands — not one giant spinner.

## 1. Read

`data-fetching-suspense.md` — Dummy, when table, RSC vs Query, waterfalls, CTO.

## 2. Recap

Who owns first paint listing HTML? Who owns live filter-as-you-type?

## 3. Exercise

Design fetch ownership for: (1) `/listings` SEO page (2) seller dashboard refresh-on-focus (3) checkout mutation. Note `packages/contracts` role.

## 4. CTO question

Standard policy: “RSC for pages, Query for client islands” — accept as team rule?

## 5. Done when

- [ ] You can assign RSC vs Query without defaulting to useEffect fetch  
- [ ] You know a waterfall fix (`Promise.all`)  
- [ ] Progress updated  

## Next

[S06 — Concurrent transitions](S06-concurrent.md)
