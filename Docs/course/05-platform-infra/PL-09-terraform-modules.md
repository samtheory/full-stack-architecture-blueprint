# PL-09 — Terraform modules & state workflows

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Terraform modules · env roots · remote state · workspaces vs directories |
| Prereqs | [PL-08](PL-08-terraform-basics.md) · [PL-07](PL-07-ingress-config-secrets.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../01-system-architecture/SA-10-capacity.md`](../01-system-architecture/SA-10-capacity.md) |

## Learning outcomes

- Factor repeated infra into **modules** with inputs/outputs.
- Structure **staging vs prod** without copy-paste snowflakes.
- Choose **directory-per-env** (recommended default) vs workspaces — consciously.
- Define a safe **state workflow**: plan in PR, apply with lock, promote intentionally.

---

## 1. Dummy

A **module** is a reusable Terraform folder. Envs are thin wrappers that pass different variables into the same modules.

```mermaid
flowchart TB
  Staging[envs/staging] --> Net[module networking]
  Staging --> DB[module postgres]
  Prod[envs/prod] --> Net
  Prod --> DB
  Staging --> S1[(state staging)]
  Prod --> S2[(state prod)]
```

**Why it exists:** change backup retention once in `module/postgres`, not in six copy-pasted `main.tf` files.

---

## 2. When to use / when not

| Approach | Use when | Avoid when |
|----------|----------|------------|
| **Modules** | Same shape across envs/regions | One unique resource you’ll never repeat |
| **Directory per env** | Clear blast radius; separate state | You want one state for everything (dangerous) |
| **Workspaces** | Light env switching same config | Prod/staging need different resources/backends |
| **Giant root module** | Never as a long-term design | — |

---

## 3. Working

### Suggested layout (this blueprint)

```text
infra/terraform/
  modules/
    networking/
      main.tf
      variables.tf
      outputs.tf
    postgres/
      main.tf
      variables.tf
      outputs.tf
    registry/          # optional: container registry
  envs/
    staging/
      backend.tf
      main.tf          # module calls
      terraform.tfvars
    prod/
      backend.tf
      main.tf
      terraform.tfvars
```

### Module call

```hcl
# envs/staging/main.tf
module "postgres" {
  source = "../../modules/postgres"

  environment    = "staging"
  instance_class = "db.t3.micro"
  multi_az       = false
}

module "postgres" {
  # prod example differs by tfvars — same source
}
```

```hcl
# modules/postgres/variables.tf
variable "environment" { type = string }
variable "instance_class" { type = string }
variable "multi_az" { type = bool }
```

```hcl
# modules/postgres/outputs.tf
output "endpoint" {
  value     = /* provider resource address */
  sensitive = true
}
```

### State workflow (team)

```mermaid
sequenceDiagram
  participant Dev
  participant PR as Pull request
  participant CI
  participant Cloud
  Dev->>PR: change module/env
  CI->>CI: terraform plan (staging)
  PR->>Dev: review plan
  Dev->>CI: merge
  CI->>Cloud: apply staging (lock)
  Note over CI,Cloud: prod apply = manual approval
```

| Rule | Why |
|------|-----|
| Separate state keys per env | Blast radius |
| Locking enabled | No dual apply |
| Plan artifact retained | Audit |
| Prod apply gated | Human accountability |
| Module version tags (later) | Pin shared modules |

### Workspaces vs directories

| | Directories | Workspaces |
|---|-------------|------------|
| State | Naturally separate backends/keys | Same backend, different workspace names |
| Clarity | High for newcomers | Easy to apply wrong workspace |
| This course default | **Directories** | Optional advanced |

### Promoting changes

```text
1. Change modules/postgres (backup_retention)
2. Plan/apply staging
3. Smoke app + restore drill notes ([DB-09](../04-data-stores/DB-09-backups-ha.md))
4. Plan/apply prod with same module version
```

Don’t “hotfix prod module” then forget staging.

### Worst vs best

```text
❌ One state file for staging+prod resources
✅ Isolated env roots + backends
❌ Module with 40 optional knobs “just in case”
✅ Small modules matching bounded infra concerns
❌ terraform apply -auto-approve in prod CI without gate
✅ Explicit approval + plan review
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Module source `../` breaks in CI | Consistent repo layout; or module registry versions |
| tfvars diverge silently | Document required vars; CI validate |
| State moved without `terraform init -migrate-state` | Follow migrate procedure; never copy state by hand |
| Cross-env data source footgun | Explicit; prefer outputs pipeline over peering everything |

### App vs infra boundary

| Terraform modules | Not Terraform (usually) |
|-------------------|-------------------------|
| VPC, RDS, IAM, DNS, registry | Hono routes, React pages |
| Cluster provisioning (optional) | Day-2 Deployment image tags ([PL-06](PL-06-deployments-services.md)) |
| Secret *stores* | Secret *values* rotation runbooks |

GitOps ([PL-10](README.md)) often applies app manifests; Terraform stays under `infra/terraform`.

### Test seams

- `terraform plan` per env on PR (matrix).
- Policy checks (OPA/tfsec) on modules.
- Break-glass: documented `state pull` only for platform leads.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Structure | Module library + env roots from the second environment |
| Risk | Prod state access = production access — RBAC the backend |
| Cost | Good modules reduce drift incidents |

**ADR triggers:** workspaces vs dirs · Terraform Cloud/Enterprise · forbidding console · module registry.

**Automate:** fmt/validate/plan; apply with OIDC; notify on state lock contention.

**Evolution:** add `modules/kubernetes` only when cluster is chosen over PaaS ([PL-11](PL-11-cto-compose-k8s-paas.md)).

---

## Exercises

1. **Dummy:** Why should staging and prod not share one Terraform state file?
2. **Working:** Sketch `modules/postgres` inputs you’d need for marketplace staging vs prod (multi-az, backups).
3. **CTO memo:** Directory-per-env vs workspaces for a 3-person team — pick one.

## Related

- [PL-08 Terraform basics](PL-08-terraform-basics.md) · [PL-10 GitOps](PL-10-gitops.md) · [PL-11 CTO Compose/K8s/PaaS](PL-11-cto-compose-k8s-paas.md)
- [DB-09 Backups](../04-data-stores/DB-09-backups-ha.md) · [SA-10 Capacity](../01-system-architecture/SA-10-capacity.md)
