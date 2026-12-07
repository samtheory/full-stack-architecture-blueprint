# Guided study — page-by-page

Short **sessions** that walk one knowledge page at a time. Use with chat: say **`next`** to advance, or open the next `S##-*.md` yourself.

**Order source:** [`../PRIORITY.md`](../PRIORITY.md) · **Progress:** [`../STUDY-PROGRESS.md`](../STUDY-PROGRESS.md) · **Catalog:** [`../COURSE.md`](../COURSE.md)

## Ritual (every session ~15–25 min)

1. **Read** the full knowledge page (Dummy → CTO).
2. **Do** the exercise in the session file (rewrite / sketch / answer).
3. **Check** “Done when”.
4. Mark the row in [`../STUDY-PROGRESS.md`](../STUDY-PROGRESS.md).
5. Open the **Next** session (or say `next` in chat).

```mermaid
flowchart LR
  Read[Read page] --> Ex[Exercise]
  Ex --> Done[Done when]
  Done --> Prog[Update progress]
  Prog --> Next[Next session]
```

## Weeks

| Week | Folder | Theme |
|------|--------|--------|
| 1 | [week-01/](week-01/README.md) | Foundations — coupling, SOLID, DI, Repository, Adapter ✅ |
| 2 | [week-02/](week-02/README.md) | System shape — layered → … → monorepo ✅ |
| 3 | [week-03/](week-03/README.md) | Frontend + React ✅ |
| 4 | [week-04/](week-04/README.md) | Domain + edges ✅ — PRIORITY sprint complete |

## Session file shape

See [`_SESSION-TEMPLATE.md`](_SESSION-TEMPLATE.md).
