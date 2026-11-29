# PL-02 — Dockerfile best practices (multi-stage)

| Field | Value |
|-------|--------|
| Category | 05-platform-infra |
| Status | `complete` |
| Stack | Dockerfile · multi-stage · Bun/Node · non-root · layer cache |
| Prereqs | [PL-01](PL-01-containers.md) · [BE-01 Bun](../02-backend-hono-bun/BE-01-bun-runtime.md) helpful |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../../tech-space/backend-architecture.md`](../../tech-space/backend-architecture.md) |

## Learning outcomes

- Write a **multi-stage** Dockerfile so build tools don’t ship in the runtime image.
- Order layers for **cache** (deps before source).
- Run as **non-root**, expose the API port, and avoid secrets in layers.
- Know monorepo constraints: build **context** and which package is the image target.

---

## 1. Dummy

A Dockerfile is a **recipe** that builds an image. Multi-stage = cook in a messy kitchen, serve from a clean plate.

```mermaid
flowchart LR
  Build[Stage: install + build] --> Artifacts[dist / binary]
  Artifacts --> Run[Stage: slim runtime + CMD]
```

**Why it exists:** smaller, safer images for Hono API (and later Next) without baking the whole monorepo toolchain into prod.

---

## 2. When to use / when not

| Invest in a solid Dockerfile when | Defer when |
|-----------------------------------|------------|
| Shipping API/web to any host/K8s/PaaS | Only running Postgres via Compose ([PL-03](PL-03-compose-local.md)) |
| CI must produce a deployable artifact | Local `bun run` is enough for the current lesson |
| Multiple engineers need identical runtimes | One-off script on a single machine |

---

## 3. Working

### Multi-stage sketch (Hono API — illustrative)

Monorepo reality: build context is often **repo root** or `clouds/market-place-server` — pick one and document. pnpm workspace copies need care (lockfile + filtered deploy).

```dockerfile
# --- build ---
FROM oven/bun:1 AS build
WORKDIR /app

# Cache deps: copy manifests first (adjust paths to your package)
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY src ./src
# If using tsc emit; Bun can also run TS — prefer explicit prod entry
RUN bun build ./src/index.ts --outdir ./dist --target bun

# --- runtime ---
FROM oven/bun:1-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system app && adduser --system --ingrouproup app
COPY --from=build --chown=app:app /app/dist ./dist
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD bun -e "fetch('http://127.0.0.1:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["bun", "./dist/index.js"]
```

Verify image tags (`oven/bun`, health path) against the real server when implementing — `/health` should match your Hono routes.

### Node variant (when Bun isn’t the prod runtime)

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S app && adduser -S app -G app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER app
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

Production may run Node even if local DX is Bun ([BE-01](../02-backend-hono-bun/BE-01-bun-runtime.md)) — **ADR** the runtime.

### Practices checklist

| Do | Don’t |
|----|-------|
| Pin major tags (`postgres:16-alpine`, `node:22-alpine`) | `latest` in prod Compose/K8s |
| `.dockerignore` (node_modules, .git, .env) | Copy secrets into build context |
| Non-root `USER` | Root by default “for convenience” |
| Multi-stage slim runtime | Ship compilers/test tooling in final image |
| One process per container (API **or** Postgres) | API+Postgres+Redis in one Dockerfile |

### `.dockerignore` (minimum)

```gitignore
node_modules
.git
.env
.env.*
**/dist
**/.turbo
graphify-out
```

### Worst vs best

```text
❌ COPY . . then npm install  (busts cache; huge context)
✅ Copy lockfile + manifests → install → copy source → build
❌ ENV DATABASE_PASSWORD=secret in Dockerfile
✅ Inject at runtime (Compose/K8s secrets)
❌ bun as root listening on 0.0.0.0 without care
✅ Non-root; documented port; healthcheck
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Monorepo “file not found” in build | Correct context + COPY paths; pnpm `deploy` / turbo prune patterns |
| Image works locally, dies in CI | Same platform/arch; lockfile committed |
| Fat 1GB+ API image | Multi-stage; alpine/slim; don’t copy whole repo |
| Healthcheck kills boot | `start-period`; match real listen address |

### Next.js note

Web images often need `output: 'standalone'` (when adopted) — separate Dockerfile from API. Don’t put RSC secrets in `NEXT_PUBLIC_*` ([FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md)).

### Test seams

- `docker build -t marketplace-api:local .`
- Run with `--env-file`; hit `/health` and one `/v1` route.
- Scan image (Trivy etc.) in CI later (Phase 6).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Artifact | CI builds and pushes immutable tags (`git sha`) |
| Runtime | Decide Bun vs Node for **prod** in an ADR |
| Cost | Large images = slower deploys + registry bills |

**ADR triggers:** Bun in production containers · distroless bases · monorepo build tool (turbo prune vs package-local Dockerfile).

**Automate:** build in CI; fail on root user / secret-looking `ENV` in Dockerfile lint.

---

## Exercises

1. **Dummy:** Why is multi-stage smaller/safer than a single `FROM bun` that installs and runs?
2. **Working:** Sketch `.dockerignore` + layer order for `clouds/market-place-server`.
3. **CTO memo:** Bun local + Node container prod — acceptable? One risk, one mitigation.

## Related

- [PL-01 Containers](PL-01-containers.md) · [PL-03 Compose](PL-03-compose-local.md)
- [BE-01 Bun](../02-backend-hono-bun/BE-01-bun-runtime.md) · Phase 6 build artifacts
