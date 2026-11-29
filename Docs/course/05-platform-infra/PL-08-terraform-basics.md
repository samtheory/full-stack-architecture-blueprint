# PL-08 — Terraform fundamentals & state

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Terraform · providers · plan/apply · remote state |
| Prereqs | [PL-05](PL-05-k8s-mental-model.md) · [PL-07](PL-07-ingress-config-secrets.md) · [DB-10](../04-data-stores/DB-10-cto-engine-pick.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../../../infra/README.md`](../../../infra/README.md) |

## Learning outcomes

- Treat cloud resources as **code**: declare → plan → apply.
- Explain **state** as Terraform’s memory of real-world IDs.
- Use **remote state** + locking for teams (never “laptop is source of truth”).
- Scope year-1 IaC: managed Postgres, networking, maybe cluster/registry — not every YAML in the universe.

---

## 1. Dummy

Terraform is a tool that **creates and updates** infrastructure from `.tf` files by talking to provider APIs (AWS, GCP, Azure, Cloudflare, …).

```mermaid
flowchart LR
  TF[*.tf files] --> Plan[terraform plan]
  Plan --> Apply[terraform apply]
  Apply --> Cloud[Cloud APIs]
  Apply --> State[terraform.tfstate]
  State --> Plan
```

**Why it exists:** click-ops clusters can’t be reviewed, diffed, or reproduced for staging/prod parity.

---

## 2. When to use / when not

| Prefer Terraform when | Prefer something else when |
|-----------------------|----------------------------|
| Cloud accounts, VPC, RDS, registries, DNS | Pure local Compose ([PL-03](PL-03-compose-local.md)) |
| Multi-env repeatability | One throwaway sandbox you’ll delete tomorrow |
| Reviewable infra PRs | App Deployments only — Kustomize/Helm/GitOps may own those ([PL-10](README.md)) |

**Split of duties (common):** Terraform = cloud foundation; Kubernetes manifests = app runtime ([PL-06](PL-06-deployments-services.md)). Overlap is an ADR.

---

## 3. Working

### Minimal root module shape

```text
infra/terraform/
  versions.tf      # required_version + providers
  providers.tf
  main.tf          # resources
  variables.tf
  outputs.tf
  backend.tf       # remote state config
```

### Provider + resource sketch (illustrative Postgres)

```hcl
terraform {
  required_version = ">= 1.5.0"
  required_providers {
    # pick one cloud — example shape only
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

resource "aws_db_instance" "marketplace" {
  identifier              = "marketplace-${var.environment}"
  engine                  = "postgres"
  engine_version          = "16"
  instance_class          = var.db_instance_class
  allocated_storage       = 20
  db_name                 = "marketplace"
  username                = var.db_username
  password                = var.db_password # prefer Secrets Manager in real designs
  storage_encrypted       = true
  backup_retention_period = 7
  skip_final_snapshot     = var.environment != "prod"
}
```

Exact resources vary by cloud — the **workflow** matters more in this lesson.

### Core commands

```bash
terraform init      # providers + backend
terraform plan      # show diff vs state
terraform apply     # mutate cloud
terraform destroy   # tear down (careful)
```

Always read the plan. Never apply blind in prod.

### State

| Fact | Implication |
|------|-------------|
| State maps resources → cloud IDs | Losing state ≠ deleting cloud resources (orphans) |
| Local `terraform.tfstate` | Fine for solo labs; bad for teams |
| Remote backend (S3/GCS/Azurerm + lock) | Required for shared envs |
| Secrets in state | State can contain sensitive values — encrypt + restrict ACL |

```hcl
terraform {
  backend "s3" {
    bucket         = "org-tf-state"
    key            = "marketplace/prod/terraform.tfstate"
    region         = "eu-central-1"
    dynamodb_table = "tf-locks" # locking example
    encrypt        = true
  }
}
```

### Variables & outputs

```hcl
variable "environment" {
  type = string
}

output "db_endpoint" {
  value     = aws_db_instance.marketplace.address
  sensitive = true
}
```

Pass outputs into app config pipelines — don’t copy passwords into Slack.

### Worst vs best

```text
❌ terraform apply on shared prod from a laptop with local state
✅ CI/CD role + remote state + plan artifact reviewed
❌ Hard-code prod account IDs in ten files
✅ variables + workspaces or per-env roots ([PL-09](PL-09-terraform-modules.md))
❌ Store db_password in plaintext tfvars in git
✅ Generate/store in secret manager; inject at apply time
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| State lock stuck | Break lock only with procedure; find who holds it |
| Drift (console click) | `plan` reveals; forbid console or import |
| Partial apply | Re-plan; fix errors; never hand-edit state casually |
| Wrong account | Explicit provider aliases / env isolation |

### Relationship to this monorepo

| Path | Role |
|------|------|
| `infra/docker-compose.yml` | Local Postgres |
| `infra/terraform/` (future) | Cloud SoR, networks, registries |
| `clouds/` / k8s manifests | App deploy |

### Test seams

- `terraform fmt` + `validate` in CI.
- `plan` on PR (no apply) for staging root.
- Separate prod apply with approval gate (Phase 6).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | Terraform the **managed database + networking**; PaaS may reduce need for cluster TF |
| Ownership | Platform owns state backends; app teams consume outputs |
| Cost | State mismanagement costs more than writing modules early |

**ADR triggers:** Terraform vs Pulumi/CDK · who may apply prod · console changes allowed or not.

**Automate:** init/validate/plan on PR; apply on merge to `infra` main with OIDC roles.

---

## Exercises

1. **Dummy:** What does `terraform plan` compare besides your `.tf` files?
2. **Working:** List three resources you’d put in Terraform for marketplace staging (not Compose).
3. **CTO memo:** Require remote state before second engineer touches infra — yes/no.

## Related

- [PL-09 Modules & state workflows](PL-09-terraform-modules.md) · [PL-07 Ingress/secrets](PL-07-ingress-config-secrets.md)
- [DB-10 Engine pick](../04-data-stores/DB-10-cto-engine-pick.md) · [`infra/README.md`](../../../infra/README.md)
