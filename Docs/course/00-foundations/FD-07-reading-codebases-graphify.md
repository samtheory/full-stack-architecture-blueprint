# FD-07 — Reading codebases & Graphify queries

| Field | Value |
|-------|--------|
| Category | 00-foundations |
| Status | `complete` |
| Stack | Graphify · `.brain` · README hubs · path/query/explain |
| Prereqs | [FD-05 Git](FD-05-git.md) · [FD-06 Debugging](FD-06-debugging.md) |
| Related Docs | [`../../.brain/INDEX.md`](../../.brain/INDEX.md) · [`../../.brain/QUERY-GUIDE.md`](../../.brain/QUERY-GUIDE.md) · [`../../.brain/GRAPHIFY-SETUP.md`](../../.brain/GRAPHIFY-SETUP.md) |

## Learning outcomes

- Enter Docs via **`.brain`**, not random file opens.
- Use **graphify query / path / explain** before grepping the world.
- Build a personal map: hubs → one deep doc → code.
- Know when to update the graph after code/doc changes.

---

## 1. Dummy

Big repos punish linear reading. You need a **map** — Graphify + `.brain` are that map here.

```mermaid
flowchart LR
  Q[Question] --> G[graphify query]
  G --> Brain[.brain CONCEPTS/LINKS]
  Brain --> Doc[One lesson / ADR]
  Doc --> Code[apps/packages]
```

**Why it exists:** architects navigate; they don’t memorize every file.

---

## 2. When to use / when not

| Use Graphify/`.brain` when | Grep/Read directly when |
|----------------------------|-------------------------|
| “How does X relate to Y?” | You already know the file |
| Onboarding / architecture Q | Editing a specific line |
| Cross-doc dependencies | Graph missing (`graphify-out` absent) |

This repo’s rule: Graphify first for exploration (`.cursor/rules/graphify.mdc`).

---

## 3. Working

### Entry ritual

```text
1. Docs/.brain/INDEX.md
2. graphify query "<topic>"
3. CONCEPTS.md / LINKS.md for named hubs
4. Open one course or tech-space doc
5. Only then deep-read code
```

### Commands

```powershell
graphify query "Hono createApp ports adapters"
graphify path "Hexagonal Architecture" "Database Adapter Package" --undirected
graphify explain "Vertical Slice"
graphify update .
```

Recipes: [QUERY-GUIDE](../../.brain/QUERY-GUIDE.md).

### Reading order for this monorepo

| Goal | Start |
|------|-------|
| Product shape | `tech-space/project-blueprint.md` |
| Career path | `course/TRACKS.md` · `PLAN.md` |
| Decisions | `tech-space/decisions/` |
| Build steps | `walkthrough/` |

### Worst vs best

```text
❌ Open 20 Markdown files hoping for luck
✅ One query → one hub → one deep page
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Stale graph after edits | `graphify update .` |
| Inventing concepts not in LINKS | Add to `.brain` when durable |
| Query too broad | Narrow terms; use `path` |

---

## 5. Professional / CTO

Navigation skill scales hiring and reviews: “show me the seam” beats “read the monorepo.” Keep `.brain` + ADRs current as org memory.

---

## Exercises

1. **Dummy:** Name three Graphify commands.
2. **Working:** Run a query for auth/session and list two docs it surfaces.
3. **CTO memo:** Why a docs graph is cheaper than tribal knowledge.

## Related

- [FD-06 Debugging](FD-06-debugging.md) · [FD-09 Docs as product](FD-09-docs-as-product.md) · [QUERY-GUIDE](../../.brain/QUERY-GUIDE.md)
