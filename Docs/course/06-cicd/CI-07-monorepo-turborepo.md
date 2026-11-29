# CI-07 — Monorepo pipelines (Turborepo)

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | pnpm workspaces · Turborepo · `--filter` · remote cache |
| Prereqs | [CI-02](CI-02-lint-type-test.md) · [CI-03](CI-03-build-artifacts.md) · [Walkthrough 01](../../walkthrough/01-monorepo-setup/README.md) |
| Related Docs | [`../../../turbo.json`](../../../turbo.json) · [`../../tech-space/tooling.md`](../../tech-space/tooling.md) · [`../../tech-space/decisions/0001-monorepo-tooling.md`](../../tech-space/decisions/0001-monorepo-tooling.md) · [`../../knowledge/architecture-styles/monorepo.md`](../../knowledge/architecture-styles/monorepo.md) |

## Learning outcomes

- Drive CI through **Turbo task graphs** (`lint` / `typecheck` / `test` / `build`) instead of ad-hoc per-app scripts.
- Use **filters** so PRs only pay for affected packages (and their dependents).
- Enable **remote cache** so identical tasks aren’t recomputed across machines/PRs.
- Know when “run everything” is still correct (releases, lockfile bumps, tiny repos).

---

## 1. Dummy

A monorepo has many packages. Turborepo runs the **right tasks in the right order** and **skips work** that’s already been done.

```mermaid
flowchart TB
  Root[pnpm turbo run test] --> A[packages/contracts]
  Root --> B[packages/domain]
  Root --> C[clouds/api]
  A --> B
  B --> C
  Cache[(Turbo cache hit)] -.-> B
```

**Why it exists:** without a task graph, CI either retests the world every time or forgets a dependent package.

---

## 2. When to use / when not

| Prefer Turbo pipelines when | Prefer simpler when |
|-----------------------------|---------------------|
| Multiple packages with `build` deps | Single package repo |
| CI minutes climbing with full-tree runs | Prototype with 2 packages — full tree is fine |
| Shared remote cache across PR agents | No stable CI identity yet |

**When not:** inventing a custom orchestrator before Turbo/`pnpm` scripts are insufficient ([tooling.md](../../tech-space/tooling.md)).

---

## 3. Working

### This repo’s graph

Root ([`package.json`](../../../package.json)):

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

[`turbo.json`](../../../turbo.json):

| Task | Graph note |
|------|------------|
| `build` | `dependsOn: ["^build"]` — dependencies build first |
| `typecheck` / `test` | May wait on `^build` when project references need emits |
| `lint` | Usually parallel across packages |
| `dev` | `cache: false`, persistent |

### CI shape

```yaml
- run: pnpm install --frozen-lockfile
- run: pnpm lint
- run: pnpm typecheck
- run: pnpm test
# optional on main:
- run: pnpm build
```

Same entrypoints locally and in CI — architects hate “only works in Actions.”

### Filters (affected packages)

```bash
# Package and its dependents (typical PR)
pnpm turbo run lint typecheck test --filter=...[origin/main]

# One app + deps
pnpm turbo run build --filter=@fsab/api...

# Only that package (rare — misses dependents)
pnpm turbo run test --filter=contracts
```

Exact `...[origin/main]` syntax depends on Turbo version — verify against current docs when implementing. Intent: **changed + dependents**.

```yaml
# After fetch depth enough for merge-base:
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- run: pnpm turbo run lint typecheck test --filter=...[origin/main]
```

### When to skip filters

| Event | Run |
|-------|-----|
| `pnpm-lock.yaml` / root `turbo.json` change | Full tree |
| Release / main nightly | Full tree |
| Docs-only under `Docs/` | Path filter: skip heavy jobs |
| Tiny monorepo | Full tree always — simpler |

### Remote cache

```yaml
env:
  TURBO_TOKEN: ${{ secrets.TURBO_TOKEN }}
  TURBO_TEAM: ${{ vars.TURBO_TEAM }}
# or self-hosted cache — ADR the vendor
```

| Rule | Why |
|------|-----|
| Cache outputs declared in `turbo.json` | Hits require correct `outputs` |
| Don’t cache flaky tests as “green forever” | Inputs must include env that affects tests |
| Separate prod secrets from cache credentials | Cache token ≠ deploy role |

### Path filters (Actions)

```yaml
on:
  pull_request:
    paths-ignore:
      - "Docs/**"
      - "**/*.md"
```

Or split workflows: `ci-docs.yml` vs `ci-code.yml`.

### Worst vs best

```text
❌ bash loops over packages with inconsistent scripts
✅ turbo run with package.json scripts per package
❌ --filter only the changed package, skip dependents
✅ include dependents (... syntax)
❌ Remote cache without output globs
✅ outputs: ["dist/**", ".next/**"] match reality
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Cache hit serves stale types | Inputs include tsconfig; avoid ignoring source |
| Filter misses API when contracts change | Dependents graph + `^` deps correct in package.json |
| Shallow clone breaks `...[main]` | `fetch-depth: 0` |
| Windows vs Linux cache keys | Run CI on Linux; don’t share OS-specific artifacts |

### Package boundaries

Turbo speeds CI; it does **not** replace architecture lint. Keep `no-restricted-imports` so apps don’t import DB adapters ([CI-02](CI-02-lint-type-test.md), [DB-08](../04-data-stores/DB-08-port-adapters.md)).

### Test seams

- Change only `packages/ui` → API tests not re-run (if graph correct).
- Change `contracts` → API typecheck/test re-run.
- Lockfile bump → full pipeline.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | pnpm + Turborepo ([ADR 0001](../../tech-space/decisions/0001-monorepo-tooling.md)) |
| Scale | Remote cache before buying more runners |
| Risk | Wrong filters = false greens — prefer full tree until graph proven |

**ADR triggers:** Vercel Remote Cache vs self-host · Nx migration · mandatory filters on all PRs.

**Automate:** CI summary of cache hit rate; fail if `turbo.json` outputs missing for build packages.

**Cost:** engineer wait time dominates; cache ROI is usually obvious after ~10 packages.

---

## Exercises

1. **Dummy:** Why does `test` sometimes `dependsOn: ["^build"]`?
2. **Working:** Write a filter intent for a PR that only changes `clouds/market-place-server`.
3. **CTO memo:** Require remote cache before or after the 5th deployable app — pick one.

## Related

- [CI-08 Supply chain](CI-08-supply-chain.md) · [CI-02 Lint/type/test](CI-02-lint-type-test.md)
- [Monorepo knowledge](../../knowledge/architecture-styles/monorepo.md) · [Walkthrough 01](../../walkthrough/01-monorepo-setup/README.md)
