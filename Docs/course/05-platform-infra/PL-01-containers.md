# PL-01 — Why containers

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Docker · images · containers · processes |
| Prereqs | [FD-05 Git](../00-foundations/FD-05-git.md) · [DB-02 Postgres](../04-data-stores/DB-02-postgres-essentials.md) helpful |
| Related Docs | [`../../../infra/README.md`](../../../infra/README.md) · [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../../clouds/market-place-server/02-postgres-docker.md`](../../clouds/market-place-server/02-postgres-docker.md) |

## Learning outcomes

- Explain a **container** as an isolated process with a packaged filesystem — not a mini-VM.
- Separate **image** (immutable recipe) from **container** (running instance).
- Know what containers fix for this monorepo (Postgres parity, later API/web images) and what they do **not** fix (bad schema, missing backups).
- Place infra ownership in **`infra/`**, not inside the Hono package.

---

## 1. Dummy

A container runs your app (or database) the same way on every laptop: **dependencies travel with the image**.

```mermaid
flowchart LR
  Img[Image postgres:16-alpine] --> C1[Container on laptop]
  Img --> C2[Container on CI]
  Img --> C3[Container on server]
```

**Why it exists:** “works on my machine” for marketplace Postgres (and later the API) becomes “works from this image tag.”

---

## 2. When to use / when not

| Prefer containers when | Prefer not / defer when |
|------------------------|-------------------------|
| Shared DB/services for local + CI | Pure unit tests with memory repos |
| Need reproducible Postgres version | Teaching TypeScript-only kata |
| Path toward K8s/PaaS later (Phase 5.2+) | Replacing domain design with “Dockerize everything” day one |

### Containers vs VMs (architect enough)

| | Container | VM |
|---|-----------|-----|
| Isolation | Process + namespaces/cgroups | Full guest OS |
| Startup | Seconds | Often slower |
| Density | Many per host | Fewer |
| Use here | App + Postgres processes | Rare for learning path |

---

## 3. Working

### Vocabulary

| Term | Meaning |
|------|---------|
| **Image** | Immutable layers + metadata (`postgres:16-alpine`) |
| **Container** | Running (or stopped) instance of an image |
| **Registry** | Stores images (Docker Hub, GHCR, …) — detail later |
| **Volume** | Durable disk for container data (Postgres data dir) |
| **Compose** | Multi-container local topology ([PL-03](PL-03-compose-local.md)) |

### What this repo already runs

```text
infra/docker-compose.yml  →  marketplace-postgres container
clouds/market-place-server →  API process (may stay on host initially)
```

Guide: [02-postgres-docker](../../clouds/market-place-server/02-postgres-docker.md). Ownership: [`infra/README.md`](../../../infra/README.md).

### Mental model for the blueprint

```mermaid
flowchart TB
  subgraph laptop [Developer laptop]
    API[Hono on host or container]
    PG[Postgres container]
    API --> PG
  end
  subgraph later [Later waves]
    K8s[Kubernetes / PaaS]
  end
  laptop -.-> later
```

Year-1 teaching default: **containerize data stores first**; API/web images follow when Dockerfiles exist ([PL-02](PL-02-dockerfile.md)).

### Worst vs best

```text
❌ “Docker” as the architecture — hiding missing ports/migrations
✅ Containers package runtime; ADR 0002 still owns persistence design
❌ One golden snowflake container never rebuilt
✅ Tagged images + Compose file in git
❌ Postgres data only in the container writable layer
✅ Named volume (Compose already does this)
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| “Docker not running” blocks all learning | Document Desktop/engine prerequisite; libSQL fallback for API-only days ([DB-04](../04-data-stores/DB-04-sqlite-libsql.md)) |
| Port 5432 conflict | `POSTGRES_PORT` in `infra/.env` |
| Image pull blocked | Mirror/cache policy; pin digests in stricter envs later |
| Treating containers as backups | Backups/PITR are DB-09 — volumes ≠ restore plan |

### Security baseline (preview)

- Don’t bake prod secrets into images ([PL-02](PL-02-dockerfile.md)).
- Local Compose passwords are for learning — not prod ([DB-09](../04-data-stores/DB-09-backups-ha.md)).

### Test seams

- `docker compose … ps` healthy.
- API connects with documented URL.
- `down -v` is destructive — label it in runbooks.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Local parity | Same major Postgres as staging |
| Cost | Container ≠ free ops — image sprawl and registries cost money |
| Evolution | Compose → K8s/PaaS is a wave decision ([PL-11](README.md) later), not week-1 |

**ADR triggers:** requiring Docker for all contributors · forbidding host-run API · pinning base image digests.

**Automate:** Compose in CI for integration tests; fail if healthcheck never passes.

---

## Exercises

1. **Dummy:** One sentence — image vs container.
2. **Working:** Where should Postgres Compose live in this monorepo, and why not inside `clouds/market-place-server`?
3. **CTO memo:** Mandate Docker Desktop for all FE-only contributors — yes/no and why.

## Related

- [PL-02 Dockerfile](PL-02-dockerfile.md) · [PL-03 Compose](PL-03-compose-local.md)
- [`infra/README.md`](../../../infra/README.md) · [DB-10 Engine pick](../04-data-stores/DB-10-cto-engine-pick.md)
