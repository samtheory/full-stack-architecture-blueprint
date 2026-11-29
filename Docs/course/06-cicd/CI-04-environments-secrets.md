# CI-04 — Environments & secrets

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | GitHub Environments · staging/prod · OIDC / secrets · promotion |
| Prereqs | [CI-01](CI-01-pipeline-anatomy.md) · [CI-03](CI-03-build-artifacts.md) · [PL-07](../05-platform-infra/PL-07-ingress-config-secrets.md) |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [`../05-platform-infra/PL-11-cto-compose-k8s-paas.md`](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) · [`../04-data-stores/DB-10-cto-engine-pick.md`](../04-data-stores/DB-10-cto-engine-pick.md) |

## Learning outcomes

- Model **dev / staging / prod** as separate configs, data, and deploy rights.
- Use **GitHub Environments** (or equivalent) for protection rules and secret scoping.
- Inject secrets at deploy time — never bake them into images or git.
- Promote the **same artifact digest** across environments.

---

## 1. Dummy

An environment is not a branch name alone — it’s **where** the app runs, **which** secrets it gets, and **who** may change it.

```mermaid
flowchart LR
  Art[Image sha-abc] --> Staging[staging env]
  Staging -->|promote same digest| Prod[production env]
  SecS[staging secrets] --> Staging
  SecP[prod secrets] --> Prod
```

**Why it exists:** one leaked `DATABASE_URL` or unscoped deploy token should not equal total compromise of every stage.

---

## 2. When to use / when not

| Separate env when | Collapse when |
|-------------------|---------------|
| Real user data / payments | Pure local Compose ([PL-03](../05-platform-infra/PL-03-compose-local.md)) |
| Different approval rules | Solo spike with throwaway cloud |
| Staging must mirror prod shape | “Staging” that’s a shared laptop |

**When not:** five near-identical envs with no traffic — cost without learning.

---

## 3. Working

### Environment matrix (marketplace)

| Env | Purpose | Data | Deploy |
|-----|---------|------|--------|
| **local** | DX | Compose/libSQL | Manual |
| **preview** | PR feedback ([CI-05](CI-05-preview-envs.md)) | Ephemeral / anonymized | Auto on PR |
| **staging** | Integration + QA | Synthetic / scrubbed | Auto on `main` |
| **prod** | Customers | Real SoR | Gated promotion |

### GitHub Actions Environments

```yaml
deploy-staging:
  needs: build-image
  if: github.ref == 'refs/heads/main'
  environment: staging
  runs-on: ubuntu-latest
  steps:
    - run: echo "Deploy ${{ needs.build-image.outputs.digest }} to staging"

deploy-production:
  needs: [build-image, deploy-staging]
  environment:
    name: production
    url: https://api.marketplace.example
  runs-on: ubuntu-latest
  steps:
    - run: echo "Deploy same digest to production"
```

Configure in repo settings: **required reviewers** on `production`, wait timer optional, restrict to `main`.

### Secrets hierarchy

| Scope | Examples | Use |
|-------|----------|-----|
| Repo / org secrets | Non-prod shared tooling tokens | Rare |
| Environment secrets | `DATABASE_URL`, `SESSION_SECRET` | Per env |
| OIDC → cloud | Assume role; no long-lived AWS keys in GitHub | Preferred |

```yaml
permissions:
  id-token: write
  contents: read
# then cloud login via OIDC — no static cloud key in secrets when possible
```

Align with [PL-07](../05-platform-infra/PL-07-ingress-config-secrets.md): cluster/PaaS secret stores hold runtime values; CI holds deploy credentials only.

### Config vs secret

| Config (non-secret) | Secret |
|---------------------|--------|
| `LOG_LEVEL`, public API URL, feature flag defaults | DB URLs with passwords, JWT signing keys, Stripe keys |

### Promotion rule

```text
❌ Rebuild for prod with “prod Dockerfile args”
✅ Ship image@sha that passed staging smoke
```

### Worst vs best

```text
❌ One GitHub secret DATABASE_URL used by staging and prod jobs
✅ Environment-scoped secrets
❌ Prod deploy from any branch
✅ environment: production + branch filter + reviewers
❌ Echo secrets in logs for “debugging”
✅ Masked secrets; redacted structured logs
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Staging≈prod config drift | Same Terraform modules/overlays; checklist ([PL-09](../05-platform-infra/PL-09-terraform-modules.md)) |
| Secret rotated in vault, not in env | Sync job / ESO; restart workloads |
| Fork PR steals secrets | Don’t run privileged deploy workflows on `pull_request` from forks |
| “Hotfix” bypasses staging | Break-glass runbook with post-facto staging verify ([CI-06](CI-06-release-strategies.md)) |

### Test seams

- Staging smoke: `/health` + one `/v1` write/read.
- Prove prod job cannot read staging-only secrets (negative test in process).
- Dry-run deploy permissions with least privilege.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Access | Prod deploy = production access — treat like root |
| Data | Staging never holds raw prod PII without ADR |
| Cost | One solid staging beats three ignored envs |

**ADR triggers:** number of envs · who approves prod · OIDC mandatory · secret manager vendor.

**Automate:** environment protection; secret scanning; alert on prod deploy without preceding staging digest.

---

## Exercises

1. **Dummy:** Why shouldn’t staging and prod share one `DATABASE_URL` secret?
2. **Working:** Sketch Actions jobs for staging (auto) and prod (approval) using the same image sha.
3. **CTO memo:** Required reviewer for prod — eng manager vs on-call only — pick one.

## Related

- [CI-05 Preview envs](CI-05-preview-envs.md) · [CI-06 Release strategies](CI-06-release-strategies.md)
- [CI-03 Artifacts](CI-03-build-artifacts.md) · [PL-07 Secrets](../05-platform-infra/PL-07-ingress-config-secrets.md)
