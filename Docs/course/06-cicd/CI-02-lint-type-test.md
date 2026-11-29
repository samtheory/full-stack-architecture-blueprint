# CI-02 — Lint, typecheck & tests on PR

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | ESLint · TypeScript · Vitest · pnpm · Turborepo |
| Prereqs | [CI-01](CI-01-pipeline-anatomy.md) · [FD-03 TypeScript](../00-foundations/FD-03-typescript.md) · [FD-06 Debugging](../00-foundations/FD-06-debugging.md) |
| Related Docs | [`../../walkthrough/02-typescript-tooling/README.md`](../../walkthrough/02-typescript-tooling/README.md) · [`../../../turbo.json`](../../../turbo.json) · [`../../tech-space/tooling.md`](../../tech-space/tooling.md) |

## Learning outcomes

- Gate PRs on **lint + typecheck + unit/contract tests**.
- Run checks through **Turbo** at the monorepo root for consistent scripts.
- Keep the suite **fast and deterministic** enough to be required.
- Know what belongs on PR vs nightly (e2e, full DB matrix).

---

## 1. Dummy

If CI doesn’t run the same quality bar as a careful teammate, merges will rot the blueprint.

```mermaid
flowchart TB
  PR[Pull request] --> Lint[pnpm lint]
  PR --> TC[pnpm typecheck]
  PR --> Test[pnpm test]
  Lint --> Gate{All green?}
  TC --> Gate
  Test --> Gate
  Gate -->|yes| Merge[Allow merge]
  Gate -->|no| Block[Block merge]
```

**Why it exists:** architecture rules (imports, types, contracts) only hold if automation enforces them.

---

## 2. When to use / when not

| Required on every PR | Defer / selective |
|----------------------|-------------------|
| Lint (incl. boundary rules when present) | Full Playwright e2e (smoke on main / nightly) |
| `tsc` / package typecheck | Multi-engine DB matrix (libsql+pg+mariadb) — sample on PR, full on main |
| Unit + repository contract tests | Load tests |

**When not:** skipping typecheck “because Turbo is slow” — fix caching instead.

---

## 3. Working

### Root commands (this repo)

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
```

Turbo task graph ([`turbo.json`](../../../turbo.json)):

| Task | Notes |
|------|-------|
| `lint` | Per-package lint |
| `typecheck` | May `dependsOn: ["^build"]` for project refs |
| `test` | May depend on upstream builds |
| `build` | Artifacts for packages that emit `dist` |

### PR job sketch

```yaml
- run: pnpm install --frozen-lockfile
- run: pnpm lint
- run: pnpm typecheck
- run: pnpm test
```

Use **frozen lockfile** so CI matches committed deps.

### What each gate catches

| Gate | Catches |
|------|---------|
| **Lint** | Style footguns, `no-restricted-imports` (domain mustn’t import Hono/SQL) |
| **Typecheck** | Contract drift between packages |
| **Unit tests** | Pure domain/use-case regressions |
| **Contract tests** | Adapter LSP breaks ([DB-08](../04-data-stores/DB-08-port-adapters.md)) |

### Caching (enough for 6.1)

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: "22"
    cache: pnpm
```

Turbo remote cache is wave **6.3** depth; local Turbo cache on the runner still helps within a job.

### Fail fast ordering

```text
install → lint → typecheck → test
```

Lint/type are cheaper signal than long integration tests — fail before paying for DB containers when possible.

### Worst vs best

```text
❌ pnpm install without frozen lockfile
✅ --frozen-lockfile (or pnpm equivalent enforce)
❌ “test” job that only echoes ok
✅ Real Vitest (or package runner) with failing assertion proven
❌ Ignore type errors with // @ts-ignore sprawl
✅ Fix types or narrow with Zod at boundaries
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Different Node than local | Pin `node-version` + `.nvmrc` / `packageManager` |
| Windows path tests fail in Linux CI | Avoid OS-specific paths; run critical tests in Linux |
| Flaky time/network tests | Fake clocks; mock HTTP; retry policy narrow |
| Monorepo runs everything always | `--filter` changed packages ([CI-07](CI-07-monorepo-turborepo.md)); start with full tree while small |

### Integration tests on PR

```yaml
services:
  postgres:
    image: postgres:16-alpine
    env:
      POSTGRES_PASSWORD: marketplace
    ports: ["5432:5432"]
    options: >-
      --health-cmd "pg_isready"
      --health-interval 5s
```

Only when packages declare integration scripts — keep unit-only green without Docker when possible ([PL-03](../05-platform-infra/PL-03-compose-local.md)).

### Test seams

- Break ESLint rule → PR red.
- Break `Listing` type export → typecheck red.
- Contract test against memory adapter always in PR.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Merge | Lint+types+tests are non-negotiable |
| Speed | Protect <10–15 min PR feedback early |
| Quality | Architecture lint > bikeshed format wars |

**ADR triggers:** Biome vs ESLint · required coverage % · forbidding skip in CI.

**Automate:** branch protection requiring this workflow; CODEOWNERS for `turbo.json` / eslint config.

---

## Exercises

1. **Dummy:** Why run typecheck on PR if “it compiled on my machine”?
2. **Working:** Write the three `pnpm` lines and where you’d add a Postgres service for adapter tests.
3. **CTO memo:** Require 80% coverage on day one — approve or reject for this blueprint.

## Related

- [CI-01 Pipeline anatomy](CI-01-pipeline-anatomy.md) · [CI-03 Build artifacts](CI-03-build-artifacts.md)
- [Walkthrough 02](../../walkthrough/02-typescript-tooling/README.md) · [BE-12 Testing Hono](../02-backend-hono-bun/BE-12-testing-hono.md)
