# W3 · S01 — Feature-Sliced Design (FSD)

| Field | Value |
|-------|--------|
| Week | 3 — Frontend + React |
| Band | P1 |
| Knowledge page | [feature-sliced-design.md](../../architecture-styles/feature-sliced-design.md) |
| Time | 20–25 min |
| Prev | [W2 S05 Monorepo](../week-02/S05-monorepo.md) |
| Next | [S02-react-modern.md](S02-react-modern.md) |

## Goal

Organize Next/React UI into FSD layers with **downward-only imports** — no `components/` dump.

## 1. Read

`feature-sliced-design.md` — Dummy layers, when/when not, Next App Router folder notes, anti-patterns, CTO.

## 2. Recap

```text
app → pages → widgets → features → entities → shared
```

Imports only go **down**.

## 3. Exercise

Place each for marketplace web:

| UI piece | FSD layer |
|----------|-----------|
| Listing card used in search + seller dashboard | |
| “Publish listing” button + mutation | |
| `/sell/new` route screen | |
| Button / Input primitives | |
| `apps/web` providers / router shell | |

## 4. CTO question

Strict FSD from day 1 vs lightweight feature folders — which for a 3-eng Next app in this monorepo?

## 5. Done when

- [ ] You can list FSD layers in order  
- [ ] You know shared must not import features  
- [ ] Progress updated  

## Next

[S02 — React modern lifecycle](S02-react-modern.md)
