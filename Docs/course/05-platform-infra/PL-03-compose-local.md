# PL-03 — Docker Compose for local monorepo

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Docker Compose · `infra/` · Postgres · env files · healthchecks |
| Prereqs | [PL-01](PL-01-containers.md) · [PL-02](PL-02-dockerfile.md) · [DB-02](../04-data-stores/DB-02-postgres-essentials.md) |
| Related Docs | [`../../../infra/README.md`](../../../infra/README.md) · [`../../../infra/docker-compose.yml`](../../../infra/docker-compose.yml) · [`../../clouds/market-place-server/02-postgres-docker.md`](../../clouds/market-place-server/02-postgres-docker.md) |

## Learning outcomes

- Run the repo’s **Compose stack** for local Postgres from `infra/`.
- Wire Hono to `localhost` connection strings without putting the DB inside the API package.
- Use **healthchecks**, **volumes**, and **env files** correctly for learning environments.
- Know how Compose grows (API service later) without becoming accidental production orchestration.

---

## 1. Dummy

Compose is a **YAML topology**: services, ports, volumes, env. One command starts the local data plane.

```mermaid
flowchart LR
  CLI[docker compose up] --> PG[postgres service]
  PG --> Vol[marketplace_pg_data volume]
  API[Hono on host] --> PG
```

**Why it exists:** every engineer (and CI) gets the same Postgres 16 without installing it on the OS.

---

## 2. When to use / when not

| Use Compose when | Prefer something else when |
|------------------|----------------------------|
| Local/dev integration (DB, redis, mailhog) | Production multi-node HA ([DB-09](../04-data-stores/DB-09-backups-ha.md), K8s/PaaS later) |
| Documented onboarding for this monorepo | Unit tests that need zero Docker (memory/libSQL) |
| Smoke-testing API against real Postgres | Replacing Terraform/K8s as the prod control plane |

---

## 3. Working

### What’s in this repo today

```yaml
# infra/docker-compose.yml (summary)
services:
  postgres:
    image: postgres:16-alpine
    ports:
      - "${POSTGRES_PORT:-5432}:5432"
    environment:
      POSTGRES_USER: ${POSTGRES_USER:-marketplace}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-marketplace}
      POSTGRES_DB: ${POSTGRES_DB:-marketplace}
    volumes:
      - marketplace_pg_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U … -d …"]
volumes:
  marketplace_pg_data:
```

Full file: [`infra/docker-compose.yml`](../../../infra/docker-compose.yml).

### Commands (from repo root)

```powershell
Copy-Item infra/.env.example infra/.env   # once

docker compose -f infra/docker-compose.yml --env-file infra/.env up -d
docker compose -f infra/docker-compose.yml ps
docker compose -f infra/docker-compose.yml logs -f postgres
```

Stop (keep data):

```bash
docker compose -f infra/docker-compose.yml down
```

Wipe data (destructive):

```bash
docker compose -f infra/docker-compose.yml down -v
```

### Point the API at Postgres

```text
DATABASE_DRIVER=postgres
DATABASE_URL=postgresql://marketplace:marketplace@localhost:5432/marketplace
```

Host port maps to container `5432`. If API later runs **inside** Compose, hostname becomes `postgres` (service name), not `localhost`.

### Why `infra/` (enforce)

| Location | Verdict |
|----------|---------|
| `infra/` | ✅ Shared DB/brokers for clouds + apps |
| Inside `clouds/market-place-server` | ❌ DB is not the API package |
| Repo root only | OK for tiny repos; clutters workspace as stack grows |

### Growing the stack (teaching path)

```yaml
# future sketch — not required for wave 5.1
services:
  postgres: { … }
  api:
    build:
      context: ../clouds/market-place-server
      dockerfile: Dockerfile
    environment:
      DATABASE_URL: postgresql://marketplace:marketplace@postgres:5432/marketplace
    depends_on:
      postgres:
        condition: service_healthy
    ports:
      - "3000:3000"
```

Keep **prod secrets** out of committed Compose; use `.env` (gitignored) + `.env.example`.

### Worst vs best

```text
❌ Commit infra/.env with real passwords
✅ .env.example documented; .env gitignored
❌ Compose as only “HA plan” for production
✅ Local parity tool; prod is managed Postgres/K8s/PaaS
❌ depends_on without healthcheck (API races DB boot)
✅ condition: service_healthy when API joins Compose
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Port in use | Change `POSTGRES_PORT`; update `DATABASE_URL` |
| Volume holds old auth | `down -v` only if OK to wipe; or align env with existing volume |
| Windows path / engine quirks | Docker Desktop running; WSL2 backend documented |
| CI flaky DB | Healthcheck retries; wait script; don’t share one volume across jobs |

### Networks (preview of PL-04)

Compose creates a default network; services resolve by **service name**. Host-run Hono uses published ports. Detail in wave 5.2.

### Test seams

- `pg_isready` via healthcheck green.
- Clouds guide acceptance: [02-postgres-docker](../../clouds/market-place-server/02-postgres-docker.md).
- Contract tests against Compose Postgres ([DB-08](../04-data-stores/DB-08-port-adapters.md)).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Local standard | Compose in `infra/` for Postgres (this blueprint) |
| Prod | Not “Compose on a VM forever” without an ADR |
| Cost | One Compose file beats six README snowflakes |

**ADR triggers:** moving API fully into Compose for all devs · adding Redis/minio to `infra/` · using Compose in prod.

**Automate:** `compose up` in integration job; cache images; fail on unhealthy after N seconds.

**Evolution:** networking/volumes depth → [PL-04](PL-04-networks-volumes-healthchecks.md); orchestration → [PL-05](PL-05-k8s-mental-model.md); CTO compare → [PL-11](README.md).

---

## Exercises

1. **Dummy:** What does `down -v` delete that `down` keeps?
2. **Working:** From a clean clone, list exact commands to healthy Postgres + example `DATABASE_URL`.
3. **CTO memo:** Keep API on host vs API-in-Compose for year-1 onboarding — pick one.

## Related

- [PL-01 Containers](PL-01-containers.md) · [PL-02 Dockerfile](PL-02-dockerfile.md) · next [PL-04](PL-04-networks-volumes-healthchecks.md)
- [`infra/README.md`](../../../infra/README.md) · [DB-10 Engine pick](../04-data-stores/DB-10-cto-engine-pick.md)
