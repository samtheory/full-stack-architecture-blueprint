# PL-05 — Kubernetes mental model

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Kubernetes · cluster · nodes · pods · control plane |
| Prereqs | [PL-01](PL-01-containers.md) · [PL-04](PL-04-networks-volumes-healthchecks.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../01-system-architecture/SA-03-c4.md`](../01-system-architecture/SA-03-c4.md) |

## Learning outcomes

- Describe Kubernetes as a **declarative orchestrator** for containers across machines.
- Name the core objects: **Pod**, **Node**, **Deployment**, **Service** (detail in [PL-06](PL-06-deployments-services.md)).
- Contrast **Compose (one host)** vs **K8s (cluster)** for this marketplace blueprint.
- Know when K8s is earned vs when managed PaaS/Compose-staging is enough ([PL-11](README.md) later).

---

## 1. Dummy

You declare the **desired state** (“3 API replicas, healthy, behind a stable name”). Kubernetes **continuously reconciles** reality toward that state.

```mermaid
flowchart TB
  User[kubectl / GitOps] --> API[API server]
  API --> Sched[Scheduler]
  Sched --> NodeA[Node A]
  Sched --> NodeB[Node B]
  NodeA --> Pod1[Pod: api]
  NodeB --> Pod2[Pod: api]
  Svc[Service marketplace-api] --> Pod1
  Svc --> Pod2
```

**Why it exists:** containers alone don’t restart across hosts, load-balance, or roll out safely at cluster scale.

---

## 2. When to use / when not

| Prefer Kubernetes when | Prefer Compose / PaaS when |
|------------------------|----------------------------|
| Multi-service, multi-node, team platform | Solo/local Postgres + API ([PL-03](PL-03-compose-local.md)) |
| Need rolling deploys, HPA, namespaces | Managed Cloud Run / Fly / Railway covers needs |
| Org already runs a cluster | Year-1 marketplace with one API + managed Postgres |

**When not:** “resume-driven K8s” before Dockerfiles, healthchecks, and migrations are boring.

---

## 3. Working

### Control plane vs data plane

| Piece | Role |
|-------|------|
| **API server** | Front door for all cluster ops |
| **etcd** | Cluster state store |
| **Scheduler** | Places pods on nodes |
| **Controllers** | Deployments, etc. reconcile desired→actual |
| **kubelet** (per node) | Runs pods on that machine |
| **Nodes** | VMs/bare metal that run workloads |

You rarely touch etcd directly — you apply YAML/Helm/Kustomize to the API.

### Object hierarchy (marketplace sketch)

```text
Cluster
  └─ Namespace: marketplace
       ├─ Deployment/api          → creates Pods (Hono)
       ├─ Service/api             → stable DNS + ClusterIP
       ├─ Deployment/web          → Next (optional)
       └─ (Postgres often external managed — not a casual in-cluster DB)
```

**Pod** = smallest deployable unit (usually **one** main container + optional sidecars). Pods are mortal — IPs change; don’t target pod IPs from apps.

### Compose → K8s dictionary

| Compose | Kubernetes |
|---------|------------|
| `services.api` | Deployment (+ Pod template) |
| service name DNS | Service DNS (`api.marketplace.svc.cluster.local`) |
| `ports` publish | Service + optional Ingress ([PL-07](README.md)) |
| named volume | PersistentVolumeClaim |
| `healthcheck` | livenessProbe / readinessProbe |
| `replicas` (deploy) | Deployment `spec.replicas` |
| `.env` file | ConfigMap / Secret ([PL-07](README.md)) |

### Where the marketplace DB lives

```mermaid
flowchart LR
  Pods[API Pods in K8s] --> Managed[(Managed Postgres)]
  Local[Laptop Compose] --> LocalPG[(infra/ Postgres)]
```

Default teaching stance: **managed Postgres in prod** ([DB-09](../04-data-stores/DB-09-backups-ha.md), [DB-10](../04-data-stores/DB-10-cto-engine-pick.md)); Compose Postgres locally. Running stateful DB *in* K8s needs operators/discipline — optional advanced path, not wave 5.2 default.

### Worst vs best

```text
❌ Memorize kubectl flags without desired-state mental model
✅ “Declare Deployment; controller keeps N ready pods”
❌ One giant Pod with API+Postgres+Redis
✅ Separate Deployments; external managed DB
❌ Treat kubectl apply snowflake cluster as source of truth forever
✅ Git-declared manifests / GitOps later ([PL-10](README.md))
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| CrashLoopBackOff | Read logs; fix image/cmd; probes too aggressive |
| Pending pods | Resources, node selectors, PVC unbound |
| Works in Compose, fails in K8s | localhost→Service DNS; config via env; readiness |
| Accidental cluster admin | RBAC least privilege (security track) |

### C4 mapping

| C4 | K8s-ish |
|----|---------|
| Container (app) | Deployment of that app |
| Container (DB) | Often external system outside cluster |
| Deployment diagram | Nodes, namespaces, ingress edge |

### Test seams

- Local: kind/minikube/k3d for learning (optional).
- Staging cluster applies same manifests as prod (different values).
- Don’t learn K8s only on production.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | Often **PaaS or single VM + Compose** until ops capacity exists |
| When cluster | Multiple services, team ownership, compliance isolation |
| Cost | Control plane + people cost dominate small apps |

**ADR triggers:** adopting EKS/GKE/AKS · forbidding in-cluster Postgres · requiring multi-az nodes.

**Automate:** policy as code later; baseline = versioned manifests in git.

**Narrative:** K8s is an operating model, not a badge — earn it with deploy pain Compose can’t solve.

---

## Exercises

1. **Dummy:** Why must clients use a Service name instead of a Pod IP?
2. **Working:** Map `infra` Postgres + host Hono to a future `Deployment` + external DB diagram.
3. **CTO memo:** Stay on Compose staging 12 more months vs adopt managed K8s now — one criterion.

## Related

- [PL-04 Networks/volumes](PL-04-networks-volumes-healthchecks.md) · [PL-06 Deployments/Services](PL-06-deployments-services.md)
- [SA-03 C4](../01-system-architecture/SA-03-c4.md) · [PL-01 Containers](PL-01-containers.md)
