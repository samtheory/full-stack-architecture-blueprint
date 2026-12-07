# W3 · S04 — Effects & sync

| Field | Value |
|-------|--------|
| Week | 3 — Frontend + React |
| Band | P1 |
| Knowledge page | [effects-and-sync.md](../../react-rendering/effects-and-sync.md) |
| Time | 20 min |
| Prev | [S03](S03-state-rerenders.md) |
| Next | [S05-data-fetching.md](S05-data-fetching.md) |

## Goal

Use `useEffect` only to **sync with external systems**; ban state↔state sync effects; know cleanup + races.

## 1. Read

`effects-and-sync.md` — Dummy, when/when not, worst sync effect, subscription cleanup, Effect Event note.

## 2. Recap

Effect runs ____ commit. Prefer derive `fullName` how?

## 3. Exercise

Rewrite mentally:

```ts
useEffect(() => setFull(first + " " + last), [first, last]);
```

Then: is “fetch listings on mount in useEffect” the App Router default? What instead?

## 4. CTO question

Ban “useEffect as data layer” in PR checklist — yes/no for this Next monorepo?

## 5. Done when

- [ ] You can spot an illegal sync effect  
- [ ] You know cleanup for subscriptions  
- [ ] Progress updated  

## Next

[S05 — Data fetching & Suspense](S05-data-fetching.md)
