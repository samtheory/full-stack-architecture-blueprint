# QA-10 — CTO: quality gates vs speed

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | Required CI · risk-based gates · flake budget · DORA balance |
| Prereqs | [QA-01](QA-01-testing-pyramid.md) · [QA-07](QA-07-flaky-policy.md) · [CI-09](../06-cicd/CI-09-dora-metrics.md) |
| Related Docs | [SA-11 Fitness](../01-system-architecture/SA-11-evolutionary-fitness.md) · [OBS-10 Reliability](../08-observability/OBS-10-cto-reliability-product.md) |

## Learning outcomes

- Design **gates that protect users** without freezing delivery.
- Prefer risk-based required checks over “all tests always.”
- Balance DORA speed metrics with change-fail / flake reality.
- Fund test debt like product debt.

---

## 1. Dummy

```mermaid
flowchart LR
  Change[Change] --> Gates[Required gates]
  Gates -->|pass| Ship[Ship]
  Gates -->|fail| Fix[Fix]
  Gates -.->|too many flakes| Distrust[Team ignores CI]
```

**Why it exists:** gates only work if the team trusts them.

---

## 2. When to use / when not

| Strict required gate | Soft / nightly |
|----------------------|----------------|
| Lint, typecheck, unit, contract smoke | Full browser matrix |
| Authz / payment critical E2E smoke | Mutation whole-repo |
| Frozen lockfile | Experimental suites |

---

## 3. Working — year-1 gate set

| Gate | Required on PR? |
|------|-----------------|
| Lint + typecheck + unit | Yes |
| Integration affected packages | Yes |
| Playwright smoke (few) | Yes |
| Load / mutation | Nightly / weekly |
| Flaky quarantine | Visible dashboard |

### Narrative

```text
Speed without gates → incidents
Gates without trust → shadow process
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| 40-min required CI | Turbo filter; parallel; shrink E2E |
| Bypass culture | Fix flakes; temporary waive with owner |
| Zero gates | Restore minimum from [CI-02](../06-cicd/CI-02-lint-type-test.md) |

---

## 5. Professional / CTO

Quality policy is **executive product**. Publish: required checks, flake SLA, when to waive. Tie to error budgets ([OBS-05](../08-observability/OBS-05-slos-error-budgets.md)) and fitness ([SA-11](../01-system-architecture/SA-11-evolutionary-fitness.md)).

**ADR triggers:** changing required CI set; coverage % mandates.

---

## Exercises

1. **Dummy:** Three required vs two nightly checks.
2. **Working:** Waiver policy for broken main.
3. **CTO memo:** How you’d respond to “tests slow us down.”

## Related

- [QA-07 Flaky](QA-07-flaky-policy.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [QA-01 Pyramid](QA-01-testing-pyramid.md)
