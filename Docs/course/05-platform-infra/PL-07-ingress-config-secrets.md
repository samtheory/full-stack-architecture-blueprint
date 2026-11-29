# PL-07 — Ingress, ConfigMaps & Secrets

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Kubernetes Ingress · ConfigMap · Secret · TLS preview |
| Prereqs | [PL-06](PL-06-deployments-services.md) · [PL-05](PL-05-k8s-mental-model.md) · [FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md) helpful |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [`../../tech-space/frontend-architecture.md`](../../tech-space/frontend-architecture.md) |

## Learning outcomes

- Route external HTTP(S) to a **Service** via **Ingress** (host/path).
- Split **ConfigMap** (non-secret config) from **Secret** (credentials).
- Inject config into Deployments without baking secrets into images ([PL-02](PL-02-dockerfile.md)).
- Know TLS/cert ownership at architect depth (cert-manager / cloud LB).

---

## 1. Dummy

**Service** is the stable in-cluster name. **Ingress** is the front door from the internet (or mesh edge) to that Service. **Config/Secret** feed the pods.

```mermaid
flowchart LR
  User[Browser] -->|HTTPS| Ing[Ingress]
  Ing --> Svc[Service marketplace-api]
  Svc --> Pods[API Pods]
  CM[ConfigMap] --> Pods
  Sec[Secret] --> Pods
```

**Why it exists:** one place for host routing + TLS; config changes without rebuilding images; secrets not in git plaintext.

---

## 2. When to use / when not

| Object | Use when | Avoid when |
|--------|----------|------------|
| **Ingress** | HTTP(S) to multiple services / hosts | Non-HTTP protocols (use LB/Service types carefully) |
| **ConfigMap** | `LOG_LEVEL`, feature flags, public URLs | Database passwords |
| **Secret** | `DATABASE_URL`, API keys, TLS material | Large binary blobs; “config that isn’t secret” |
| **Env from Secret** | Simple 12-factor apps | Needing rotation without restart — plan mounts/reloader |

PaaS (Cloud Run, etc.) may hide Ingress — same *ideas* (edge + config + secrets).

---

## 3. Working

### Ingress sketch

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: marketplace
  namespace: marketplace
  annotations:
    # controller-specific; example only
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  ingressClassName: nginx
  tls:
    - hosts: [api.marketplace.example]
      secretName: marketplace-api-tls
  rules:
    - host: api.marketplace.example
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: marketplace-api
                port:
                  number: 80
```

Path routing can send `/` → web Service and `/v1` → API — or separate hosts (`www.` vs `api.`). Prefer **API host** + Next BFF clarity ([FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md)).

### ConfigMap

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: marketplace-api
  namespace: marketplace
data:
  LOG_LEVEL: info
  CORS_ORIGINS: https://www.marketplace.example
```

```yaml
# in Deployment
envFrom:
  - configMapRef:
      name: marketplace-api
```

### Secret

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: marketplace-api
  namespace: marketplace
type: Opaque
stringData:
  DATABASE_URL: postgresql://app:...@db.example:5432/marketplace
```

```yaml
env:
  - name: DATABASE_URL
    valueFrom:
      secretKeyRef:
        name: marketplace-api
        key: DATABASE_URL
```

**Never commit** real `stringData` values. Apply from CI/CD sealed secrets, external secrets operator, or cloud secret store → synced into the cluster.

### Config vs image

| Change | Mechanism |
|--------|-----------|
| New code | New image tag → Deployment rollout |
| Log level / CORS | ConfigMap → rolling restart if env-based |
| DB password rotation | Secret update → restart pods; rotate DB user ([DB-09](../04-data-stores/DB-09-backups-ha.md)) |

### Worst vs best

```text
❌ Secret YAML with prod passwords in git
✅ External secret store + short-lived sync; git has references only
❌ NEXT_PUBLIC_ for server DB URL
✅ Server-only Secret; public config in ConfigMap
❌ One Ingress rule with regex soup for every microservice on day one
✅ Clear hosts: api. / www. ; grow paths deliberately
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| 404 from Ingress | Wrong host/path; IngressClass missing |
| 502 Bad Gateway | Service empty; probes failing ([PL-06](PL-06-deployments-services.md)) |
| TLS errors | Secret name mismatch; cert not issued |
| Config change ignored | Env consumed at process start — restart Deployment |
| Secret etcd plaintext worry | Encryption at rest; RBAC; prefer external KMS-backed stores |

### Security baseline

Align with [`security-observability.md`](../../tech-space/security-observability.md): no secrets in logs; redact; least-privilege ServiceAccounts for controllers that read Secrets.

### Test seams

- `curl -H "Host: api.…" https://…/health`
- Deploy with fake Secret in staging; fail CI if Secret manifests contain `password:` literals (policy).
- Rotate a staging secret and confirm pods pick up after rollout.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Edge | Managed LB + Ingress (or PaaS HTTPS) — don’t invent TLS |
| Secrets | Cloud KMS / Secrets Manager as source of truth |
| Cost | Cert automation beats manual PFX tickets |

**ADR triggers:** Ingress controller choice · sealed-secrets vs ESO · mono-host path routing vs multi-host.

**Automate:** cert expiry alerts; secret sync health; Ingress conformance smoke tests.

---

## Exercises

1. **Dummy:** Why is `DATABASE_URL` a Secret and `LOG_LEVEL` a ConfigMap?
2. **Working:** Sketch Ingress hosts for Next web + Hono API for this marketplace.
3. **CTO memo:** Store secrets only in cluster etcd vs external manager — pick for year-1.

## Related

- [PL-06 Deployments/Services](PL-06-deployments-services.md) · [PL-08 Terraform](PL-08-terraform-basics.md)
- [FE-10 Auth/BFF](../03-frontend-react-next/FE-10-auth-ux-bff.md) · [security-observability](../../tech-space/security-observability.md)
