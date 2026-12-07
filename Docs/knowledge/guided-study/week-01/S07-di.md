# W1 · S07 — Dependency Injection

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [dependency-injection.md](../../design-patterns/dependency-injection.md) |
| Time | 20–25 min |
| Prev | [S06](S06-dip.md) |
| Next | [S08-repository.md](S08-repository.md) |

## Goal

Wire dependencies at the **composition root** (`createApp(deps)`), not by constructing infra inside use cases.

## 1. Read

DI page — Dummy, when/when not, Hono `createApp(deps)`, CTO overuse (DI container day-1).

## 2. Recap

DI is *how* you supply what DIP demanded. Composition root = one place that new’s adapters and passes ports in.

## 3. Exercise

Sketch:

```ts
createApp({
  listings: createListingsRepo(env.DATABASE_DRIVER),
  clock: () => new Date(),
})
```

Where does this live in the monorepo (`apps/api` vs `packages/application`)? What must *not* call `createListingsRepo`?

## 4. CTO question

Manual DI vs DI framework for a 3-eng modular monolith — which do you pick year-1 and why?

## 5. Done when

- [ ] You can explain composition root  
- [ ] Use cases don’t `new` Postgres clients  
- [ ] Progress updated  

## Next

[S08 — Repository](S08-repository.md)
