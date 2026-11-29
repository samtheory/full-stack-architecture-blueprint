# PL-04 — Networks, volumes & healthchecks

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Docker Compose networks · volumes · healthchecks · depends_on |
| Prereqs | [PL-01](PL-01-containers.md) · [PL-03](PL-03-compose-local.md) |
| Related Docs | [`../../../infra/docker-compose.yml`](../../../infra/docker-compose.yml) · [`../../../infra/README.md`](../../../infra/README.md) · [`../../clouds/market-place-server/02-postgres-docker.md`](../../clouds/market-place-server/02-postgres-docker.md) |

## Learning outcomes

- Explain how Compose **DNS** resolves service names on a shared network.
- Choose **volumes** for durable data vs bind mounts for live code.
- Write **healthchecks** that gate dependents (`service_healthy`).
- Map these ideas forward to Kubernetes probes and PersistentVolumes ([PL-05](PL-05-k8s-mental-model.md), [PL-06](PL-06-deployments-services.md)).

---

## 1. Dummy

Containers talk on a **network**; durable bytes live on a **volume**; “ready?” is a **healthcheck**.

```mermaid
flowchart LR
  API[api service] -->|DNS: postgres:5432| PG[postgres]
  PG --> Vol[(named volume)]
  HC[healthcheck pg_isready] --> PG
  API -.->|waits until healthy| HC
```

**Why it exists:** without these three, local stacks race, lose data, or hard-code brittle IPs.

---

## 2. When to use / when not

| Pattern | Use when | Avoid when |
|---------|----------|------------|
| Bridge/user-defined network | Multi-service Compose | Single container you only `docker run` |
| Named volume | Postgres/redis data | Storing secrets you need to edit as files daily |
| Bind mount | Hot-reload app source in dev | Mounting prod DB data from a laptop path |
| Healthcheck + `depends_on` | API must not start before DB accepts connections | Fake “always healthy” that hides broken deps |

---

## 3. Working

### Networks

Compose creates a default project network. Services reach each other by **service name**:

```text
Host-run Hono  →  localhost:5432          (published port)
API in Compose →  postgres:5432           (service DNS)
```

```yaml
services:
  postgres:
    networks: [marketplace]
  api:
    networks: [marketplace]
    environment:
      DATABASE_URL: postgresql://marketplace:marketplace@postgres:5432/marketplace
networks:
  marketplace:
    driver: bridge
```

Publishing ports (`"5432:5432"`) is for **host access** — not required for container-to-container traffic.

### Volumes

| Kind | Compose | Use |
|------|---------|-----|
| **Named volume** | `marketplace_pg_data:/var/lib/postgresql/data` | DB files (this repo) |
| **Bind mount** | `./src:/app/src` | Dev live edit |
| **Anonymous** | omit name | Ephemeral — easy to lose track of |

```yaml
volumes:
  marketplace_pg_data:   # declared; Docker manages location
```

`docker compose down` keeps named volumes; `down -v` **deletes** them.

### Healthchecks

From this repo’s Postgres service:

```yaml
healthcheck:
  test: ["CMD-SHELL", "pg_isready -U marketplace -d marketplace"]
  interval: 5s
  timeout: 5s
  retries: 10
```

Gate the API:

```yaml
api:
  depends_on:
    postgres:
      condition: service_healthy
```

`depends_on` **without** `condition` only waits for container start — not readiness.

### App health (when API is containerized)

```dockerfile
HEALTHCHECK CMD curl -f http://127.0.0.1:3000/health || exit 1
```

Expose a cheap `/health` (liveness) and optionally `/ready` (DB ping) — maps to K8s probes later ([PL-06](PL-06-deployments-services.md)).

### Worst vs best

```text
❌ DATABASE_URL=...@localhost inside a Compose api service talking to postgres
✅ Host: localhost · In-network: postgres
❌ No healthcheck; API crashes in a restart loop on cold boot
✅ pg_isready + service_healthy
❌ Bind-mount the Postgres data directory from a Dropbox path
✅ Named volume for DB data
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| “Connection refused” from api→db | Same network; correct hostname; wait for healthy |
| Data “vanished” after recreate | Used anonymous volume or `down -v` |
| Healthcheck false negatives | Longer `start_period`; correct user/db in `pg_isready` |
| Windows file sharing pain on bind mounts | Prefer named volumes for DB; bind only source |

### Mapping to Kubernetes (preview)

| Compose | Kubernetes |
|---------|------------|
| Service DNS name | Service ClusterIP DNS |
| Named volume | PersistentVolumeClaim |
| healthcheck | livenessProbe / readinessProbe |
| depends_on healthy | readiness — endpoints only when Ready |

### Test seams

- `docker compose ps` shows `(healthy)`.
- From a throwaway container on the same network: `pg_isready -h postgres`.
- Document destructive `down -v` in onboarding ([PL-03](PL-03-compose-local.md)).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Local | Explicit networks + volumes + healthchecks in `infra/` |
| Prod | Same *concepts* via K8s/PaaS — not raw Compose forever |
| Cost | Lost volumes = lost trust; label destructive commands |

**ADR triggers:** shared external Docker network across projects · binding host DB paths in team Compose.

**Automate:** CI fails if healthcheck never passes within N seconds.

---

## Exercises

1. **Dummy:** Why does `api` use hostname `postgres` instead of `127.0.0.1` inside Compose?
2. **Working:** Add a sketch `depends_on` block so a future `api` service waits for healthy Postgres.
3. **CTO memo:** Allow bind-mounted Postgres data for “easier backups” — approve or reject.

## Related

- [PL-03 Compose](PL-03-compose-local.md) · [PL-05 K8s mental model](PL-05-k8s-mental-model.md) · [PL-06 Deployments/Services](PL-06-deployments-services.md)
- [`infra/docker-compose.yml`](../../../infra/docker-compose.yml)
