# PL-10 — GitOps overview

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Git as source of truth · reconcile agents (Argo CD / Flux concepts) · CI builds images |
| Prereqs | [PL-06](PL-06-deployments-services.md) · [PL-07](PL-07-ingress-config-secrets.md) · [PL-09](PL-09-terraform-modules.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../06-cicd/README.md`](../06-cicd/README.md) |

## Learning outcomes

- Define **GitOps**: desired cluster state lives in Git; an agent reconciles the cluster to match.
- Separate **CI** (build/test/push image) from **CD** (reconcile manifests).
- Know where Terraform fits (foundation) vs GitOps (app runtime on Kubernetes).
- Spot failure modes: drift, secret handling, broken “main is prod.”

---

## 1. Dummy

You don’t SSH to prod and `kubectl apply` forever. You **merge a PR**; a controller notices Git changed and updates the cluster.

```mermaid
flowchart LR
  Dev[PR merge] --> Git[Git desired state]
  CI[CI] -->|build + push| Reg[Image registry]
  Git --> Agent[Argo CD / Flux]
  Reg --> Agent
  Agent -->|reconcile| Cluster[Kubernetes]
```

**Why it exists:** auditable deploys, fewer snowflake clusters, rollbacks = Git revert (+ image pin).

---

## 2. When to use / when not

| Prefer GitOps when | Prefer simpler CD when |
|--------------------|------------------------|
| Kubernetes is the runtime ([PL-05](PL-05-k8s-mental-model.md)) | PaaS “git push deploy” is enough ([PL-11](PL-11-cto-compose-k8s-paas.md)) |
| Multiple apps/envs need the same control plane | Solo Compose staging ([PL-03](PL-03-compose-local.md)) |
| Compliance wants deploy audit trail | Prototype with manual `kubectl` (temporary) |

**When not:** adopting Argo before you have immutable image tags and health probes ([PL-02](PL-02-dockerfile.md), [PL-06](PL-06-deployments-services.md)).

---

## 3. Working

### Principles

| Principle | Meaning |
|-----------|---------|
| **Declarative** | Manifests describe desired Deployments/Services/Ingress |
| **Versioned** | Git history is the change log |
| **Pulled** | Cluster agent pulls (or watches) Git — credentials outbound |
| **Continuous** | Drift is detected and corrected (or alerted) |

### CI vs GitOps CD

| Step | Owner |
|------|-------|
| Lint / test / build | CI (Phase 6) |
| Push `marketplace-api:sha-abc` | CI → registry |
| Update manifest tag (PR or automation) | CI bot or human |
| Apply to cluster | **GitOps agent** (not `kubectl` from CI, ideally) |

Push-from-CI `kubectl apply` can work — it’s just weaker GitOps (cluster creds in CI; less continuous reconcile).

### Repo layouts (pick one)

```text
# A — app repo + deploy repo
apps monorepo → builds images
gitops repo → k8s/marketplace/api.yaml overlays

# B — monorepo paths
deploy/k8s/base/
deploy/k8s/overlays/staging/
deploy/k8s/overlays/prod/
```

Kustomize/Helm are packaging details — GitOps cares that **rendered desired state** is reviewable.

### Env promotion

```text
1. Merge → staging overlay uses new image tag
2. Agent syncs staging; smoke tests
3. PR promotes same tag to prod overlay
4. Agent syncs prod
```

Same image digest staging→prod ([PL-06](PL-06-deployments-services.md)).

### Secrets

GitOps + Secrets: **don’t** commit raw Secret YAML. Use sealed-secrets, SOPS, or External Secrets Operator pulling from a manager ([PL-07](PL-07-ingress-config-secrets.md)).

### Terraform boundary

| GitOps | Terraform |
|--------|-----------|
| Deployments, Services, Ingress, CronJobs | VPC, RDS, IAM, cluster create, DNS zone |
| Day-2 app changes | Slow-changing foundation |

Crossing the line either way needs an ADR ([PL-09](PL-09-terraform-modules.md)).

### Worst vs best

```text
❌ kubectl apply from laptop as the only prod path
✅ Git merge → reconcile; break-glass documented
❌ latest tag in GitOps manifests
✅ immutable digest/sha tags
❌ Secrets in plain manifests on main
✅ encrypted/ref-based secrets
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Agent out of sync / stuck | Health of Application; RBAC; Git access |
| Manifest valid, app broken | Smoke tests post-sync; progressive delivery later |
| Manual cluster edit | Policy: disallow; agent self-heals or alerts drift |
| Wrong overlay promoted | CODEOWNERS; required reviews; separate prod App |

### Tools (concepts, not bake-off)

| Family | Role |
|--------|------|
| **Argo CD** | App-centric UI + sync |
| **Flux** | GitOps toolkit, Kubernetes-native controllers |
| Either | Fine — pick one; don’t run both casually |

### Test seams

- Staging Application auto-sync; prod manual sync or gated.
- CI checks `kustomize build` / `helm template` on PR.
- Revert commit → observe rollback.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| When on K8s | GitOps is the default CD model |
| When on PaaS | Platform CD may replace Argo — still keep Git as intent |
| Cost | Agent + training vs faster audit and fewer heroes |

**ADR triggers:** Argo vs Flux · mono vs multi deploy repos · auto-sync prod.

**Automate:** image updater or CI PR for tags; sync waves; Slack on sync fail.

**Narrative:** “Production is a Git commit away from explanation.”

---

## Exercises

1. **Dummy:** Who applies manifests in GitOps — CI job or cluster agent (preferred)?
2. **Working:** Sequence CI build → tag update → staging sync → prod promote for Hono API.
3. **CTO memo:** Require GitOps before or after first production K8s workload — pick one.

## Related

- [PL-11 CTO platform pick](PL-11-cto-compose-k8s-paas.md) · [PL-06 Deployments](PL-06-deployments-services.md) · [PL-09 Terraform modules](PL-09-terraform-modules.md)
- Phase 6 [CI/CD](../06-cicd/README.md)
