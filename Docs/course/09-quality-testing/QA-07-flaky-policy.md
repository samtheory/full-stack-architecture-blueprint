# QA-07 — Flaky test policy

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Quarantine · retry limits · ownership · flake budget |
| Prereqs | [QA-05](QA-05-e2e-playwright.md) · [QA-06](QA-06-test-data.md) · [CI-02](../06-cicd/CI-02-lint-type-test.md) |
| Related Docs | [QA-10 Gates](QA-10-cto-quality-gates.md) · [SS-10 Psych safety](../11-soft-skills-leadership/SS-10-psych-safety.md) |

## Learning outcomes

- Treat flakes as **defects**, not “just rerun.”
- Quarantine with owner + deadline — don’t delete silently forever.
- Limit CI retries so flakes stay visible.
- Protect psych safety: fix systems, don’t shame authors.

---

## 1. Dummy

```mermaid
flowchart LR
  Flake[Intermittent fail] --> Quarantine[Quarantine + owner]
  Quarantine --> Fix[Fix root cause]
  Fix --> Restore[Back in required suite]
```

**Why it exists:** ignored flakes train the team to ignore red CI.

---

## 2. When to use / when not

| Quarantine | Don’t |
|------------|-------|
| Proven intermittent | Hide failing product bug |
| After 2+ documented flakes | Skip without ticket |

---

## 3. Working — policy sketch

```text
1. Repro or log evidence
2. Open ticket: owner, severity, quarantine label
3. Max N automatic retries in CI (small)
4. Fix within SLA or delete test + gap plan
```

### Worst vs best

```text
❌ “Rerun workflow” as the process
✅ Quarantine board + flake rate metric
```

---

## 4. Rich

| Cause | Fix |
|-------|-----|
| Timing | Explicit waits / events |
| Shared data | [QA-06](QA-06-test-data.md) isolation |
| Order dependence | Shuffle / isolate |
| Real race in app | Fix product |

---

## 5. Professional / CTO

Flake rate is a **DORA-adjacent** signal: it burns change lead time. Publish weekly flake count; budget fix time like features ([QA-10](QA-10-cto-quality-gates.md)).

**ADR triggers:** quarantine allowlist in CI; retry policy.

---

## Exercises

1. **Dummy:** Steps after a flaky Playwright test.
2. **Working:** Draft quarantine ticket fields.
3. **CTO memo:** Max acceptable flake % for required CI.

## Related

- [QA-09 Mutation](QA-09-mutation-property.md) · [QA-05 E2E](QA-05-e2e-playwright.md)
