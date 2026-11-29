# QA-09 — Mutation / property testing overview

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Property-based · mutation testing · invariants · targeted use |
| Prereqs | [QA-02](QA-02-unit-seams.md) · [QA-01](QA-01-testing-pyramid.md) · [BE-04](../02-backend-hono-bun/BE-04-zod-validation.md) |
| Related Docs | [QA-10 Gates](QA-10-cto-quality-gates.md) · [FD-08 Complexity](../00-foundations/FD-08-complexity.md) |

## Learning outcomes

- Explain **property tests** (invariants over many inputs) vs example tests.
- Explain **mutation testing** (did tests catch deliberate code bugs?).
- Apply selectively to parsers, money math, authz predicates — not every UI.
- Know cost: slower CI, specialist tooling.

---

## 1. Dummy

```text
Property: for all amounts >= 0, fee(amount) <= amount
Mutation: change `>` to `>=` — do tests fail?
```

```mermaid
flowchart LR
  Examples[Example tests] --> Props[Property tests]
  Props --> Mut[Mutation score optional]
```

**Why it exists:** example tests miss edge spaces; weak tests miss real bugs.

---

## 2. When to use / when not

| Useful | Skip |
|--------|------|
| Pure domain rules, parsers, serializers | Snapshot-heavy React |
| Money / tax / fee functions | Year-1 everywhere mandate |
| Authz predicate matrices | Flaky E2E |

---

## 3. Working

### Property sketch

```ts
// illustrative — fee never exceeds amount
fc.assert(fc.property(fc.nat(), (amount) => fee(amount) <= amount));
```

### Mutation sketch

```text
Run mutants on packages/domain → kill rate → raise weak tests
```

### Worst vs best

```text
❌ Mutation on whole monorepo nightly burning $$$
✅ Target money + authz modules; property on Zod edge cases
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Infinite generators | Constrain domains |
| Low kill rate | Stronger asserts, not more mocks |
| CI time explosion | Package-scoped jobs |

---

## 5. Professional / CTO

These are **precision tools**. Adopt when example tests lie; don’t fashion-mandate. Report value on critical modules only.

**ADR triggers:** adding fast-check/Stryker to required CI.

---

## Exercises

1. **Dummy:** One marketplace invariant for property testing.
2. **Working:** Where mutation testing would pay off first.
3. **CTO memo:** Cost/benefit for a 3-eng team.

## Related

- [QA-10 Gates](QA-10-cto-quality-gates.md) · [QA-02 Seams](QA-02-unit-seams.md)
