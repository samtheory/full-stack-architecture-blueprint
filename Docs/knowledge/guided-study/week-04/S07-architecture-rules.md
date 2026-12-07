# W4 · S07 — Architecture rules

| Field | Value |
|-------|--------|
| Week | 4 — Domain + edges |
| Band | P2 |
| Knowledge page | [architecture-rules.md](../../architecture-styles/architecture-rules.md) |
| Time | 20–25 min |
| Prev | [S06](S06-circuit-breaker.md) |
| Next | [S08-combination.md](S08-combination.md) |

## Goal

Turn judgment into **enforceable** rules: dependency direction, hard bans, exceptions, CI checks — fitness, not vibes.

## 1. Read

`architecture-rules.md` — core bans, dependency direction, testing/comms rules, what to automate.

## 2. Recap

One hard ban from the page (e.g. domain must not import Hono/SQL). How would CI catch it?

## 3. Exercise

Write 3 rules for this monorepo in the form: **Statement · Rationale · Guard** (lint/test/review).

## 4. CTO question

Maximal abstraction mandates vs “ban illegal deps only” — which scales the team better? (Tie to when SOLID hurts.)

## 5. Done when

- [ ] You can name enforceable guards  
- [ ] Rules feel like contracts, not style taste  
- [ ] Progress updated  

## Next

[S08 — Combination guide](S08-combination.md)
