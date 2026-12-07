# W1 · S04 — Liskov Substitution (LSP)

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [03-L.md](../../solid/03-L.md) |
| Time | 20–25 min |
| Prev | [S03](S03-ocp.md) |
| Next | [S05-isp.md](S05-isp.md) |

## Goal

Any adapter behind a port must **honor the same contract** — callers should not care which driver is wired.

## 1. Read

`03-L.md` — Dummy, contract examples, worst “fake” adapter that throws/`null` differently, best behavioral contract + tests.

## 2. Recap

LSP in one line: if code works with PortImplA, it must work with PortImplB **without changing caller expectations**.

## 3. Exercise

`TodoRepository.add` promises “saves or throws domain error.” An in-memory fake **silently drops** duplicates. Is that an LSP violation? Why? What would a contract test assert?

## 4. CTO question

Is “Postgres adapter returns `undefined` for missing; MariaDB throws” acceptable behind one port? What do you standardize?

## 5. Done when

- [ ] You can name one LSP break in adapters  
- [ ] You know contract tests protect LSP across drivers  
- [ ] Progress updated  

## Next

[S05 — ISP](S05-isp.md)
