# W2 · S01 — Layered architecture

| Field | Value |
|-------|--------|
| Week | 2 — System shape |
| Band | P0 |
| Knowledge page | [layered.md](../../architecture-styles/layered.md) |
| Time | 20–25 min |
| Prev | [W1 S09 Adapter](../week-01/S09-adapter.md) |
| Next | [S02-vertical-slice.md](S02-vertical-slice.md) |

## Goal

Separate code by **technical job** (presentation → application → domain → infrastructure) with dependencies pointing down/inward.

## 1. Read

`layered.md` — Dummy stack, when/when not, folders, worst “SQL in route”, CTO cost notes.

## 2. Recap

Draw four boxes. Arrows only go down. Which layer owns HTTP status codes vs title rules?

## 3. Exercise

Place each in a layer for this monorepo:

- Hono `POST /listings` handler  
- `createListing` use case  
- “title must be non-empty” rule  
- Postgres `INSERT`  

Name the **weakness** of layers alone (hint: feature code scatters across folders).

## 4. CTO question

Is layered enough for a marketplace year-1, or do you add vertical slices / hexagonal edges immediately? What’s your default combo?

## 5. Done when

- [ ] You can explain downward dependencies  
- [ ] You know layers answer “kind of work,” not “which feature”  
- [ ] Progress: W2 S01 current→done after exercise  

## Next

[S02 — Vertical slice](S02-vertical-slice.md)
