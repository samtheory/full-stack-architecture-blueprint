# PL-06 — Deployments & Services

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Kubernetes Deployment · Service · probes · rolling update |
| Prereqs | [PL-02](PL-02-dockerfile.md) · [PL-05](PL-05-k8s-mental-model.md) · [PL-04](PL-04-networks-volumes-healthchecks.md) |
| Related Docs | [`../../tech-space/backend-architecture.md`](../../tech-space/backend-architecture.md) · [`../02-backend-hono-bun/BE-13-observability.md`](../02-backend-hono-bun/BE-13-observability.md) |

## Learning outcomes

- Declare a **Deployment** that keeps N replicas of the Hono API image running.
- Expose pods via a **Service** (stable DNS + ClusterIP).
- Configure **readiness/liveness** probes so traffic skips bad pods.
- Describe a **rolling update** at architect depth (Ingress/TLS in [PL-07](README.md)).

---

## 1. Dummy

**Deployment** = “keep these pods alive and updated.”  
**Service** = “give them a stable name and load-balance.”

```mermaid
flowchart LR
  Deploy[Deployment api] --> P1[Pod]
  Deploy --> P2[Pod]
  Svc[Service api:80] --> P1
  Svc --> P2
  Client[Other pods / Ingress] --> Svc
```

**Why it exists:** pods die and move; Deployments replace them; Services keep a fixed VIP/DNS.

---

## 2. When to use / when not

| Object | Use | Avoid |
|--------|-----|-------|
| **Deployment** | Stateless API/web workers | Stateful DB without an operator story |
| **Service ClusterIP** | In-cluster traffic to API | Publishing DB to the world |
| **NodePort / LoadBalancer** | Lab or cloud LB entry | Exposing Postgres NodePort in prod |
| **Ingress** | HTTP(S) host/path routing | Wave 5.3 detail — preview only here |

---

## 3. Working

### Deployment (Hono API sketch)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: marketplace-api
  namespace: marketplace
  labels:
    app: marketplace-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: marketplace-api
  template:
    metadata:
      labels:
        app: marketplace-api
    spec:
      containers:
        - name: api
          image: ghcr.io/example/marketplace-api:sha-abc123
          ports:
            - containerPort: 3000
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: marketplace-api
                  key: database-url
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 512Mi
          readinessProbe:
            httpGet:
              path: /health
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /health
              port: 3000
            initialDelaySeconds: 15
            periodSeconds: 10
```

Pin images by **digest or immutable tag** (git sha) — not `:latest` ([PL-02](PL-02-dockerfile.md)).

### Service

```yaml
apiVersion: v1
kind: Service
metadata:
  name: marketplace-api
  namespace: marketplace
spec:
  selector:
    app: marketplace-api
  ports:
    - name: http
      port: 80
      targetPort: 3000
  type: ClusterIP
```

In-cluster clients use `http://marketplace-api.marketplace.svc.cluster.local` (or short `marketplace-api` in the same namespace).

### Probes

| Probe | Question | On failure |
|-------|----------|------------|
| **Readiness** | Ready for traffic? | Remove from Service endpoints |
| **Liveness** | Stuck? | Restart container |
| **Startup** (optional) | Still booting? | Delay liveness |

Keep `/health` cheap. Use `/ready` if readiness must verify DB — don’t let liveness flap on DB blips (causes restart storms).

### Rolling update (default)

```text
Deployment raises new ReplicaSet with new image
→ new pods Ready → old pods Terminated
→ Service keeps selecting pods with matching labels
```

```yaml
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1
```

Blue/green and canary are release *strategies* (Phase 6 / later PL notes) — still built on Deployments + traffic shifting.

### External Postgres

```text
Pods → Service not required for DB
Pods → Managed Postgres hostname (Secret)
Connection pools sized for replica count ([SA-10](../01-system-architecture/SA-10-capacity.md))
```

### Worst vs best

```text
❌ replicas: 3 with poolMax 50 each → DB connection storm
✅ Size pools × replicas under max_connections
❌ readiness = deep dependency check that fails when DB slow → cascading outage
✅ readiness = process up; degrade features explicitly
❌ Service type LoadBalancer on every microservice
✅ ClusterIP + one Ingress edge ([PL-07](README.md))
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Service has no endpoints | Labels mismatch selector; pods not Ready |
| Rollout stuck | Probe failing; image pull backoff; resources |
| 502 from Ingress | Upstream Service empty or wrong port |
| Config change needs reboot | Mount ConfigMap; plan rollout ([PL-07](PL-07-ingress-config-secrets.md)) |

### Sequence: deploy new API sha

```mermaid
sequenceDiagram
  participant Dev
  participant Cluster
  participant Svc as Service
  Dev->>Cluster: apply Deployment image:sha-new
  Cluster->>Cluster: start new Pods
  Cluster->>Cluster: readiness OK
  Svc->>Cluster: endpoints include new Pods
  Cluster->>Cluster: terminate old Pods
```

### Test seams

- `kubectl rollout status deployment/marketplace-api`
- Hit Service from a debug pod (`curl marketplace-api/health`)
- Load test with replica/pool math documented

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Stateless API | Deployment + Service is the default unit |
| Stateful data | Managed DB outside cluster unless ADR says otherwise |
| Change | Immutable image tags; rollout status in CI |

**ADR triggers:** min replicas · HPA on CPU/RPS · mesh vs plain Services · probe path standards.

**Automate:** CI builds image → staging apply → smoke `/health` + one `/v1` route → prod promote.

**Cost:** over-replicas without traffic waste money; under-replicas without HPA waste uptime.

---

## Exercises

1. **Dummy:** What happens to a Service when a pod fails readiness?
2. **Working:** Write label keys so Deployment, Pod template, and Service selector agree.
3. **CTO memo:** 2 replicas always-on vs 1 + HPA for year-1 API — pick one.

## Related

- [PL-05 K8s mental model](PL-05-k8s-mental-model.md) · [PL-04 Networks](PL-04-networks-volumes-healthchecks.md) · next [PL-07 Ingress/secrets](PL-07-ingress-config-secrets.md)
- [PL-02 Dockerfile](PL-02-dockerfile.md) · [SA-10 Capacity](../01-system-architecture/SA-10-capacity.md)
