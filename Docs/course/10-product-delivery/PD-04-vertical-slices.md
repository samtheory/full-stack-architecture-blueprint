# PD-04 — Breaking work into slices

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Vertical slices · thin end-to-end · walkthrough · contracts |
| Prereqs | [PD-01](PD-01-tech-spec.md) · [PD-05](PD-05-estimation.md) · [FE-07](../03-frontend-react-next/FE-07-fsd-feature-folders.md) |
| Related Docs | [`../../examples/vertical-slice-todo/README.md`](../../examples/vertical-slice-todo/README.md) · [`../../walkthrough/README.md`](../../walkthrough/README.md) |

## Learning outcomes

- Cut work as **vertical slices** (UI→API→DB) not horizontal layers-for-months.
- Ship thin end-to-end value; thicken later.
- Align tickets with packages/apps boundaries in this monorepo.
- Avoid “frontend done, waiting on API” deadlocks.

---

## 1. Dummy

```mermaid
flowchart TB
  Slice[Create listing slice]
  Slice --> Web[Next form]
  Slice --> API[Hono POST /v1/listings]
  Slice --> DB[Adapter insert]
```

**Why it exists:** horizontal batches hide integration risk until the end.

---

## 2. When to use / when not

| Vertical slice | Horizontal batch |
|----------------|------------------|
| New features | Pure infra spike with no UX yet |
| Learning/walkthrough | Mass rename across layers |

---

## 3. Working

### Slice checklist

```text
[ ] User-visible outcome
[ ] Contract/Zod sketch
[ ] One happy path through web + API + DB
[ ] Test at seams ([QA-02](../09-quality-testing/QA-02-unit-seams.md))
[ ] Follow-up tickets for edges
```

### Worst vs best

```text
❌ “Build all repositories first”
✅ Thin create-listing → demo → enrich
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Slice too fat | Split read vs write journeys |
| Fake UI against mocks forever | Hit real Hono early |
| No contract | Add `packages/contracts` first |

---

## 5. Professional / CTO

Slicing is a **delivery strategy**. Portfolio of thin slices beats big-bang modules. Pair with estimation ranges ([PD-05](PD-05-estimation.md)).

**ADR triggers:** mandating slice definition of done.

---

## Exercises

1. **Dummy:** Slice “seller uploads photo” into layers.
2. **Working:** Ticket list for first marketplace listing slice.
3. **CTO memo:** How you’d stop horizontal-only planning.

## Related

- [PD-06 Roadmaps](PD-06-roadmaps-commitments.md) · [PD-01 Spec](PD-01-tech-spec.md)
