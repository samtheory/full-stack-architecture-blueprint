# W1 · S01 — Coupling & cohesion

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [00-coupling-cohesion.md](../../solid/00-coupling-cohesion.md) |
| Time | 15–20 min |
| Prev | — |
| Next | [S02-srp.md](S02-srp.md) |

## Goal

Name **cohesion** vs **coupling** and place a thin Hono path so the route is not coupled to SQL.

## 1. Read

Full page: Dummy → Working → Rich (kinds of coupling) → CTO.

## 2. Recap (closed book)

- Cohesion = …
- Coupling = …
- Goal = high __ / low __

## 3. Exercise

Rewrite this into route → use case → port (no SQL in the route):

```ts
app.post("/listings", async (c) => {
  const body = await c.req.json();
  await sql`insert into listings ...`;
  await sendEmail(...);
  return c.json({ ok: true });
});
```

Sketch three boxes: `Route` · `createListing` · `ListingsPort`.

## 4. CTO question

Would you measure “SOLID compliance %” or “files that always change together”? Why?

## 5. Done when

- [ ] You can explain cohesion/coupling in one sentence each  
- [ ] You know the Docker test-seam rule (need Docker to unit-test a rule ⇒ too coupled)  
- [ ] Progress row S01 marked done  

## Next

[S02 — SRP](S02-srp.md)
