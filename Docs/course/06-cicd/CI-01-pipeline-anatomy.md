# CI-01 — Pipeline anatomy (trigger → artifact → deploy)

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | GitHub Actions · pnpm · Turborepo · images |
| Prereqs | [FD-05 Git](../00-foundations/FD-05-git.md) · [PL-02 Dockerfile](../05-platform-infra/PL-02-dockerfile.md) · [PL-10 GitOps](../05-platform-infra/PL-10-gitops.md) helpful |
| Related Docs | [`../../tech-space/tooling.md`](../../tech-space/tooling.md) · [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../../../turbo.json`](../../../turbo.json) |

## Learning outcomes

- Sketch a pipeline as **trigger → verify → artifact → deploy**.
- Separate **CI** (prove the change) from **CD** (ship the artifact).
- Map jobs to this monorepo: lint/type/test → build image → staging/prod.
- Know what belongs in required PR checks vs gated prod apply.

---

## 1. Dummy

Every push/PR should answer: **is this safe to merge?** Merges to main should answer: **what immutable thing do we ship?**

```mermaid
flowchart LR
  Trig[Trigger PR/push] --> Ver[Lint type test]
  Ver --> Art[Build artifact / image]
  Art --> Stage[Deploy staging]
  Stage --> Prod[Deploy prod gated]
```

**Why it exists:** humans forget steps; automation encodes the Definition of Done.

---

## 2. When to use / when not

| Automate when | Keep manual when |
|---------------|------------------|
| Lint, typecheck, unit/contract tests | One-off data surgery with runbook |
| Building versioned images | First-ever prod cutover (pair + checklist) |
| Staging deploys on main | Prod promote until trust exists (then gate, don’t skip) |

**When not:** a 40-job pipeline before packages have `lint`/`test` scripts — start thin ([CI-02](CI-02-lint-type-test.md)).

---

## 3. Working

### Anatomy

| Stage | Question | This repo |
|-------|----------|-----------|
| **Trigger** | When does it run? | `pull_request`, `push` to `main` |
| **Verify** | Is code healthy? | `pnpm lint` · `typecheck` · `test` |
| **Artifact** | What do we ship? | Docker image tagged with git sha ([CI-03](CI-03-build-artifacts.md)) |
| **Deploy** | Where does it run? | PaaS / GitOps / Compose staging ([PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)) |

### GitHub Actions sketch

```yaml
# .github/workflows/ci.yml (illustrative)
name: CI

on:
  pull_request:
  push:
    branches: [main]

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm test

  # build/push image — see CI-03; often needs: verify
```

Root scripts already exist: `lint` / `typecheck` / `test` / `build` via Turbo ([`package.json`](../../../package.json), [`turbo.json`](../../../turbo.json)).

### Branch policy (preview)

| Branch | Expectation |
|--------|-------------|
| PR → `main` | Required: verify job green |
| `main` | May build+push artifacts; deploy staging |
| Prod | Environment protection / manual approval (wave 6.2) |

### CI vs GitOps CD

```text
CI:  prove + produce image:sha
CD:  PaaS deploy OR GitOps reconcile ([PL-10](../05-platform-infra/PL-10-gitops.md))
```

Don’t conflate “tests passed” with “prod updated.”

### Worst vs best

```text
❌ Only “build on main”; PRs unchecked
✅ Required checks on every PR
❌ Deploy by copying files from a laptop
✅ Artifact from CI → env consume same digest
❌ One mega job that can’t fail partially
✅ verify then artifact (needs: verify)
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Flaky tests block all merges | Quarantine + fix; don’t skip casually |
| Pipeline 30+ minutes | Cache pnpm; Turbo remote cache later (6.3); parallel jobs |
| Secrets in logs | Mask; never echo tokens ([PL-07](../05-platform-infra/PL-07-ingress-config-secrets.md)) |
| Works locally, fails CI | Frozen lockfile; same Node/pnpm versions |

### Test seams

- Empty PR that only touches docs — still runs fast path (path filters later).
- Break a type on purpose → PR red.
- Artifact digest recorded in workflow summary.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Merge gate | No green verify → no merge |
| Artifact | Immutable; promote same build |
| Cost | Minutes × engineers; invest in cache before more runners |

**ADR triggers:** required checks list · GitHub Environments for prod · forbidding deploy from forks.

**Automate:** status checks; concurrency; OIDC to cloud (no long-lived keys) in later waves.

---

## Exercises

1. **Dummy:** Label trigger / verify / artifact / deploy on the diagram above.
2. **Working:** List three `pnpm` commands the verify job must run for this monorepo.
3. **CTO memo:** Allow merge with failing tests behind a label — yes/no and why.

## Related

- [CI-02 Lint/type/test](CI-02-lint-type-test.md) · [CI-03 Build artifacts](CI-03-build-artifacts.md)
- [PL-10 GitOps](../05-platform-infra/PL-10-gitops.md) · [Walkthrough 02 tooling](../../walkthrough/02-typescript-tooling/README.md)
