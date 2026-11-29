# SA-11 — Evolutionary architecture & fitness functions

| Field | Value |
|-------|--------|
| Category | 01-system-architecture |
| Status | `complete` |
| Stack | Fitness functions · CI gates · boundary checks · architecture rules |
| Prereqs | [SA-01](SA-01-what-architecture-is.md) · [architecture-rules](../../knowledge/architecture-styles/architecture-rules.md) · [CI-02](../06-cicd/CI-02-lint-type-test.md) |
| Related Docs | [`architecture-rules.md`](../../knowledge/architecture-styles/architecture-rules.md) · [CTO-04](../12-cto-executive/CTO-04-org-design.md) |

## Learning outcomes

- Treat architecture as **evolvable**, not a one-shot diagram.
- Define **fitness functions** — automated checks that protect architectural characteristics.
- Map fitness to this repo: lint boundaries, contracts, CI gates, graphify health.
- Know when a fitness function is overkill vs when missing one invites silent rot.

---

## 1. Dummy

A **fitness function** answers: “Did we break the architecture we claimed to keep?”

```mermaid
flowchart LR
  Change[Code change] --> CI[CI]
  CI --> Fit[Fitness checks]
  Fit -->|pass| Merge[Merge]
  Fit -->|fail| Block[Block + feedback]
```

**Why it exists:** diagrams don’t enforce; pipelines can.

---

## 2. When to use / when not

| Prefer fitness functions when | Skip / keep light when |
|-------------------------------|------------------------|
| Boundary rules already written | Solo spike / throwaway |
| Team > 2 and PRs merge often | No shared CI yet |
| Characteristic is measurable (deps, coverage, latency SLO) | Soft values only (taste) |

---

## 3. Working — blueprint fitness set

| Characteristic | Fitness idea | Where |
|----------------|--------------|--------|
| Dependency direction | No domain → Hono/SQL | lint / dep-cruiser / CI |
| Contract safety | Zod shared; FE doesn’t invent DTO | `packages/contracts` + typecheck |
| Quality bar | tests / lint / typecheck green | [CI-02](../06-cicd/CI-02-lint-type-test.md) |
| Doc/code alignment | Graphify + `.brain` after structure changes | [FD-07](../00-foundations/FD-07-reading-codebases-graphify.md) |
| Release health | Release strategy fails closed | [CI-06](../06-cicd/CI-06-release-strategies.md) |

### Worst vs best

```text
❌ “We trust reviews for hexagonal”
✅ Automated import/boundary check + review for intent
```

---

## 4. Rich

### Evolutionary loop

```text
ADR / rules → implement → fitness in CI → measure pain → revise ADR
```

Fitness without a written characteristic becomes cargo-cult gates.

### Failure modes

| Mode | Fix |
|------|-----|
| Gate too strict → bypass culture | Tighten exceptions path; fix false positives |
| Gate too weak → rot | Add one measurable check per critical rule |
| Only happy-path unit tests | Add architecture / contract tests |

---

## 5. Professional / CTO

Evolutionary architecture = **guided change**, not endless rewrite. Budget fitness like product features: few high-signal checks beat twenty flaky ones. Report fitness failures as architecture debt, not “CI noise.”

**ADR triggers:** new fitness category (latency SLO in CI); replacing manual review-only rules.

---

## Exercises

1. **Dummy:** One fitness function for “domain must not import Hono.”
2. **Working:** List 3 fitness checks already implied by this monorepo’s CI.
3. **CTO memo:** Fitness function you would add next quarter and why.

## Related

- [SA-09 Integration](SA-09-integration-patterns.md) · [SA-12 Rules](../../knowledge/architecture-styles/architecture-rules.md) · [CI-09 DORA](../05-devops-cicd/CI-09-dora-metrics.md)
