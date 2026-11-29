# QA-05 — E2E Playwright strategy

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Playwright · critical journeys · few E2E · CI smoke |
| Prereqs | [QA-01](QA-01-testing-pyramid.md) · [QA-04](QA-04-contract-tests.md) · [FE-04](../03-frontend-react-next/FE-04-next-app-router.md) |
| Related Docs | [QA-07 Flaky](QA-07-flaky-policy.md) · [CI-02](../06-cicd/CI-02-lint-type-test.md) |

## Learning outcomes

- Reserve E2E for **revenue / trust journeys**, not every screen.
- Prefer contract + integration below; Playwright at the tip.
- Design stable selectors and auth fixtures.
- Gate CI on a **small smoke** set; park deep suites nightly if needed.

---

## 1. Dummy

```mermaid
flowchart LR
  Browser[Playwright] --> Web[Next]
  Web --> API[Hono /v1]
  API --> DB[(DB)]
```

**Why it exists:** only E2E proves the full vertical slice still works.

---

## 2. When to use / when not

| E2E | Prefer lower layer |
|-----|---------------------|
| Login → list → checkout happy path | Form validation unit |
| Auth cookie/BFF wiring | Zod schema tests |
| Critical regression after release | Every admin CRUD |

---

## 3. Working — marketplace smoke

| Journey | Assert |
|---------|--------|
| Guest browses listings | 200 + content |
| Seller creates listing | Appears in list |
| Buyer checkout (sandbox) | Order confirmation |

### Rules

```text
✅ data-testid / role selectors · seeded fixtures ([QA-06](QA-06-test-data.md))
❌ Timing sleeps as primary sync · screenshot-only asserts
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Flakes | [QA-07](QA-07-flaky-policy.md); await network/UI |
| Slow CI | Parallel smoke; quarantine deep |
| Env drift | Compose/preview parity |

---

## 5. Professional / CTO

E2E count is a **cost center**. Cap critical paths; invest in pyramid base. Report flake rate as quality debt.

**ADR triggers:** Playwright in required CI; browser matrix.

---

## Exercises

1. **Dummy:** Three journeys worth E2E for marketplace.
2. **Working:** Smoke suite outline for PR vs nightly.
3. **CTO memo:** Why not 100% UI coverage via Playwright.

## Related

- [QA-06 Fixtures](QA-06-test-data.md) · [QA-01 Pyramid](QA-01-testing-pyramid.md)
