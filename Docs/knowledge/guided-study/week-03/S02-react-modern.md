# W3 · S02 — React modern lifecycle

| Field | Value |
|-------|--------|
| Week | 3 — Frontend + React |
| Band | P0 |
| Knowledge page | [modern-lifecycle.md](../../react-rendering/modern-lifecycle.md) |
| Time | 25 min |
| Prev | [S01](S01-fsd.md) |
| Next | [S03-state-rerenders.md](S03-state-rerenders.md) |

## Goal

Internalize **render → commit → effects**, pure render, and Next **Server vs Client** Components as the default model.

## 1. Read

`modern-lifecycle.md` — phases, pure UI-as-function, RSC vs `"use client"`, Dummy + CTO sections (page is long: prioritize Dummy, phases 1–4, RSC example, CTO).

## 2. Recap

Closed book: what runs during render vs after commit? Where may network I/O live by default in App Router?

## 3. Exercise

For a listings page + “Add listing” form: which parts are RSC vs Client? Why?

## 4. CTO question

App-wide `"use client"` default — ADR yes or no? Cost?

## 5. Done when

- [ ] Render purity rule clear  
- [ ] You can place RSC vs client for one marketplace screen  
- [ ] Progress updated  

## Next

[S03 — State & re-renders](S03-state-rerenders.md)
