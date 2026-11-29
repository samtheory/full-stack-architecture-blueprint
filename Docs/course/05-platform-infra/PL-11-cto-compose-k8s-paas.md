# PL-11 — CTO: Compose vs K8s vs managed PaaS

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Docker Compose · Kubernetes · managed PaaS · Terraform · GitOps |
| Prereqs | [PL-03](PL-03-compose-local.md) · [PL-05](PL-05-k8s-mental-model.md) · [PL-08](PL-08-terraform-basics.md) · [PL-10](PL-10-gitops.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../04-data-stores/DB-10-cto-engine-pick.md`](../04-data-stores/DB-10-cto-engine-pick.md) · [`../03-frontend-react-next/FE-11-cto-spa-next-mobile.md`](../03-frontend-react-next/FE-11-cto-spa-next-mobile.md) |

## Learning outcomes

- Choose a **runtime delivery model** for year-1 marketplace without resume-driven K8s.
- Keep **Compose for local**, decide **PaaS vs K8s** for staging/prod with cost and skills in view.
- Write an ADR-ready recommendation that fits this blueprint’s modular API + managed Postgres stance.
- Know what you still need either way: images, health, secrets, backups, CI.

---

## 1. Dummy

Three ways to run the packaged API — **one** domain and contracts:

```mermaid
flowchart LR
  Img[API image]
  Img --> Compose[Compose on a VM]
  Img --> PaaS[Managed PaaS]
  Img --> K8s[Kubernetes + GitOps]
  All --> PG[(Managed Postgres)]
```

**Why the choice matters:** headcount, blast radius, deploy speed, and whether you buy a platform team.

---

## 2. When to use / when not

| Model | Prefer when | Avoid when |
|-------|-------------|------------|
| **Compose (local)** | Dev/CI Postgres parity — **always here** ([PL-03](PL-03-compose-local.md)) | As the unspoken prod HA plan |
| **Compose on a VM (prod)** | Tiny team, single region, accepted downtime windows | Multi-service growth, strict uptime |
| **Managed PaaS** | Ship product; little ops staff; standard web/API | Exotic networking, many stateful sidecars |
| **Kubernetes** | Multi-service, multi-team, isolation, org already on K8s | First deploy with zero container discipline |

### Blueprint defaults (do not silently replace)

| Environment | Default stance |
|-------------|----------------|
| Laptop | Compose (`infra/`) + host or Compose API |
| Staging/prod data | **Managed Postgres** ([DB-10](../04-data-stores/DB-10-cto-engine-pick.md)) |
| Staging/prod compute (year-1) | **Managed PaaS** *or* small K8s if skills exist — **ADR required** |
| Local teaching path | Compose → Dockerfiles → K8s literacy (this phase) even if prod is PaaS |

---

## 3. Working

### Decision matrix (marketplace)

| Concern | Compose@VM | PaaS | K8s + GitOps |
|---------|------------|------|--------------|
| Time to first prod | Fast | Fastest | Slowest |
| Ops burden | You own the VM | Vendor | Cluster + agents |
| Multi-service | Awkward | Medium | Strong |
| Rollouts | Manual/script | Built-in | Deployments + GitOps ([PL-10](PL-10-gitops.md)) |
| Cost shape | Fixed VM | Scale-to-zero possible | Control plane + nodes |
| Interview/teaching | Weak prod story | Honest product path | Strong platform story |
| Fits this course | Local **yes** | Prod **often yes** | Learn **yes**; adopt when earned |

### Recommended year-1 shape

```text
Local:   infra/ Compose Postgres + API image or bun/node on host
Cloud:   Terraform → managed Postgres + registry (+ DNS)
Compute: PaaS for api + web   OR   managed K8s if platform hire exists
CD:      PaaS pipeline        OR   GitOps if K8s
```

### Evolution path

```text
1. Compose local + managed Postgres staging
2. Dockerfile + CI image ([PL-02](PL-02-dockerfile.md), Phase 6)
3. PaaS prod OR thin K8s
4. GitOps when K8s; Terraform modules for foundation ([PL-09](PL-09-terraform-modules.md))
```

### What you must have regardless

| Capability | Lesson |
|------------|--------|
| Health endpoints + probes mindset | [PL-04](PL-04-networks-volumes-healthchecks.md), [PL-06](PL-06-deployments-services.md) |
| Secrets not in git | [PL-07](PL-07-ingress-config-secrets.md) |
| Backups / RPO | [DB-09](../04-data-stores/DB-09-backups-ha.md) |
| Immutable artifacts | [PL-02](PL-02-dockerfile.md) |

### Worst vs best

```text
❌ K8s in week one with :latest and no GitOps
✅ PaaS or boring VM until deploy pain is real
❌ Compose as only DR plan
✅ Managed DB backups + documented compute failover
❌ Different business rules per host environment
✅ Same image + config overlays
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| PaaS lock-in panic | Keep Dockerfile + contracts portable; ADR exit plan |
| K8s without owners | Don’t adopt; hire or PaaS |
| “Temporary” Compose prod for 2 years | Calendar ADR review; migrate or accept risk explicitly |
| Terraform everything including React | Boundary: foundation vs app ([PL-09](PL-09-terraform-modules.md)) |

### Cost sketch

| Choice | Main cost drivers |
|--------|-------------------|
| Compose@VM | Engineer time on OS/patching |
| PaaS | Per-request/instance fees; less salary burn |
| K8s | Cluster + platform engineer(s) + GitOps |

### Test seams

- Same `/health` + `/v1` smoke on every target.
- Staging must match prod *compute class* (both PaaS or both K8s) — don’t test only Compose then discover PaaS env gaps.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Local | Compose — non-negotiable for this blueprint’s DX |
| Prod compute | Prefer **PaaS** until multi-service/ops scale demands K8s |
| Prod data | Managed Postgres — independent of compute choice |
| Teaching | Still learn K8s/GitOps/Terraform (this phase) so adoption isn’t blind |

**ADR triggers:** first prod runtime · moving Compose→PaaS · adopting EKS/GKE · forbidding kubectl prod access.

**Automate:** one deploy pipeline per chosen model; DORA metrics ([CI-09](../06-cicd/CI-09-dora-metrics.md)).

**Executive one-liner:** “We buy managed data and boring compute until complexity earns a cluster — Git remains the record of intent.”

**Alternatives considered:** Compose-only prod (ops debt); K8s-first (cost/skills); multi-cloud day one (reject).

---

## Exercises

1. **Dummy:** Name one reason Compose stays even if prod is PaaS.
2. **Working:** Fill the matrix for “3 engineers, marketplace API + Next, one region.”
3. **CTO memo (½ page):** Recommend year-1 compute + data + CD; one rejected alternative; revisit trigger.

## Related

- [PL-10 GitOps](PL-10-gitops.md) · [PL-03 Compose](PL-03-compose-local.md) · [PL-05 K8s](PL-05-k8s-mental-model.md)
- [DB-10 Engine pick](../04-data-stores/DB-10-cto-engine-pick.md) · [FE-11 SPA/Next/mobile](../03-frontend-react-next/FE-11-cto-spa-next-mobile.md)

---

## Phase 5 exit

After PL-01–PL-11 you can: containerize thoughtfully, run Compose locally, speak K8s Deployments/Services/Ingress, sketch Terraform modules/state, explain GitOps, and defend Compose vs PaaS vs K8s as a CTO.

**Next course phase:** [Phase 6 — CI/CD](../06-cicd/README.md) (`implement Phase 6 wave 6.1`).
