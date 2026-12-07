# Coupling & cohesion (before SOLID)

## One-line definition

**Cohesion** = how strongly a module’s parts belong together. **Coupling** = how much a module depends on others. High cohesion + low coupling is the real goal; SOLID is a toolkit toward that.

## Problem it solves

People jump to “apply SRP/DIP” without a vocabulary for *why* a change ripples. Coupling/cohesion names the pain first.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart TB
  subgraph Good["High cohesion / low coupling"]
    UC[createListing]
    Port[ListingsPort]
    UC --> Port
  end
  subgraph Bad["Low cohesion / high coupling"]
    God[Route+SQL+Email+Tax+JSX]
  end
```

**Why it exists:** so you can say “this file changes for five reasons” before picking a SOLID letter.

---

## 2. When to use / when not

| Use this lens when | Skip overthinking when |
|--------------------|------------------------|
| A PR touches unrelated concerns | A 20-line helper |
| Choosing package boundaries | Naming bikesheds |
| Explaining SOLID in interviews | Inventing metrics theater |

---

## 3. Working — this monorepo

| Module | Aim for |
|--------|---------|
| `packages/domain` | High cohesion around business rules |
| `packages/application` | Use cases; depend on ports only |
| Hono routes | Thin HTTP mapping — coupled to HTTP, not SQL |
| React feature folders | One user journey’s UI |

### Worst vs best

```ts
// ❌ Low cohesion: one file owns HTTP + SQL + email
export async function postListing(c: Context) {
  const body = await c.req.json();
  await sql`insert into listings ...`;
  await sendEmail(...);
  return c.json({ ok: true });
}

// ✅ Higher cohesion: route maps HTTP; use case orchestrates; port hides SQL
export async function postListing(c: Context) {
  const input = ListingCreate.parse(await c.req.json());
  const result = await deps.createListing(input);
  return c.json(result, 201);
}
```

---

## 4. Rich — kinds of coupling

| Type | Example | Prefer |
|------|---------|--------|
| Content | Module A reaches into B’s internals | Public port / package API |
| Common | Shared mutable global | Injected deps / composition root |
| External | Everyone imports Stripe SDK | Adapter behind port |
| Temporal | Must call A then B in lockstep | Explicit use case / unit of work |

**Test seam:** if you need Docker to unit-test a rule, coupling to infra is too high.

---

## 5. Professional / CTO

Measure coupling with **change frequency together** (files that always co-change) and **import direction**, not dogma. Fitness: lint that domain does not import Hono/SQL ([architecture-rules](../architecture-styles/architecture-rules.md)).

**ADR triggers:** splitting a package; allowing a new dependency direction.

---

## Related

- [SOLID README](README.md) · [01-S](01-S.md) · [05-D](05-D.md) · [hexagonal](../architecture-styles/hexagonal.md)

## Where in this repo

Priority band **P0** in [`../PRIORITY.md`](../PRIORITY.md). Study before the five letters if SOLID pages feel like trivia.
