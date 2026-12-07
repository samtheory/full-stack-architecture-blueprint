# W3 · S03 — State location & re-renders

| Field | Value |
|-------|--------|
| Week | 3 — Frontend + React |
| Band | P0 |
| Knowledge page | [state-and-rerenders.md](../../react-rendering/state-and-rerenders.md) |
| Time | 20 min |
| Prev | [S02](S02-react-modern.md) |
| Next | [S04-effects-sync.md](S04-effects-sync.md) |

## Goal

Pick the **narrowest** state home (local / URL / server / cache / context) so re-renders stay intentional.

## 1. Read

`state-and-rerenders.md` — Dummy map, when table, derived-during-render, memo abuse.

## 2. Recap

Where would you put: modal open · search filter · listing list from API · auth session?

## 3. Exercise

Marketplace search page: assign state homes for query string, results, “sort open” dropdown, selected listing id in URL.

## 4. CTO question

When do you adopt a global client store vs URL + RSC + Query?

## 5. Done when

- [ ] You can reject “everything in Context”  
- [ ] Derived values don’t need effects  
- [ ] Progress updated  

## Next

[S04 — Effects & sync](S04-effects-sync.md)
