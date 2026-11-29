# CI-03 — Build artifacts & container images

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | `pnpm build` / Turbo · Docker images · registries · immutable tags |
| Prereqs | [CI-01](CI-01-pipeline-anatomy.md) · [CI-02](CI-02-lint-type-test.md) · [PL-02](../05-platform-infra/PL-02-dockerfile.md) |
| Related Docs | [`../../../turbo.json`](../../../turbo.json) · [`../05-platform-infra/PL-10-gitops.md`](../05-platform-infra/PL-10-gitops.md) · [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) |

## Learning outcomes

- Produce **immutable artifacts**: package `dist` and/or **container images**.
- Tag images with **git sha** (not `:latest` for deploy).
- Gate image build on green verify; push only from trusted refs.
- Connect artifacts to PaaS/GitOps deploy without rebuilding on the server.

---

## 1. Dummy

Tests say the code is good. An **artifact** is the exact bits you run in staging/prod.

```mermaid
flowchart LR
  Verify[CI verify green] --> Build[turbo build / docker build]
  Build --> Reg[Registry image:sha]
  Reg --> Stage[Staging]
  Reg --> Prod[Prod same digest]
```

**Why it exists:** “rebuild on the server” drifts; promote the same digest you tested.

---

## 2. When to use / when not

| Build/push when | Skip when |
|-----------------|-----------|
| Merge to `main` / release tags | Docs-only PR (path filters) |
| Deployable apps (`clouds/market-place-server`, `apps/web`) | Pure `packages/*` libraries — build in verify via Turbo, no image |
| After verify job succeeds | Before lint/tests (wastes minutes; ships unproven code) |

---

## 3. Working

### Library / app build (Turbo)

```bash
pnpm build   # turbo run build — outputs dist/**, .next/** per turbo.json
```

```json
"build": {
  "dependsOn": ["^build"],
  "outputs": ["dist/**", ".next/**"]
}
```

CI should use the same command. Upload `dist` as workflow artifacts only if something non-container consumes them; containers usually bake `dist` in the image.

### Container image (API)

```yaml
build-image:
  needs: verify
  if: github.ref == 'refs/heads/main'
  runs-on: ubuntu-latest
  permissions:
    contents: read
    packages: write
  steps:
    - uses: actions/checkout@v4
    - uses: docker/setup-buildx-action@v3
    - uses: docker/login-action@v3
      with:
        registry: ghcr.io
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    - uses: docker/build-push-action@v6
      with:
        context: ./clouds/market-place-server   # or monorepo root — match Dockerfile
        push: true
        tags: |
          ghcr.io/org/marketplace-api:${{ github.sha }}
          ghcr.io/org/marketplace-api:main
        cache-from: type=gha
        cache-to: type=gha,mode=max
```

Prefer **sha** for deploys; moving tags (`main`) are convenience only.

### Immutability rules

| Do | Don’t |
|----|-------|
| Deploy by digest or sha tag | Deploy `:latest` |
| Rebuild only in CI | `docker build` on prod SSH |
| Record image in release notes | Lose track of what’s running |

### Multi-app monorepo

| App | Artifact |
|-----|----------|
| Hono API | `marketplace-api:${sha}` |
| Next web | `marketplace-web:${sha}` or platform build output |
| Capacitor | Store binaries — separate pipeline later |

Build only changed apps when the tree is large (filter) — fine to build both while small.

### Hand-off to CD

```text
PaaS:  set image = ghcr.io/.../api:${{ github.sha }}
GitOps: PR/bot updates Deployment image field → agent syncs ([PL-10](../05-platform-infra/PL-10-gitops.md))
```

### Worst vs best

```text
❌ Push image on every PR from forks without isolation
✅ PRs verify only; push on main/tags; protect registry write
❌ Latest in prod manifests
✅ sha/digest; staging and prod same digest when promoting
❌ Build context = entire monorepo with secrets in tree
✅ .dockerignore; narrow context ([PL-02](../05-platform-infra/PL-02-dockerfile.md))
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Image missing files | Wrong context/Dockerfile COPY paths |
| “Works in CI artifact, fails in prod” | Different arch; missing runtime env; healthcheck |
| Registry rate limits | Auth; cache; fewer retags |
| Huge images | Multi-stage; don’t copy `node_modules` of whole workspace carelessly |

### SBOM / signing (preview of 6.3)

Generate SBOM and sign images when supply chain hardens — not required to start, but don’t invent unsigned `latest` culture you’ll regret.

### Test seams

- Build image in CI → `docker run` + `curl /health`.
- Prove two envs can pull the same sha.
- Fail workflow if tag is literally `latest` only.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Artifact | Image (or platform bundle) is the release unit |
| Promote | Same digest staging → prod |
| Cost | Registry storage + build minutes; cache aggressively |

**ADR triggers:** GHCR vs ECR/GAR · multi-arch builds · who can push prod tags.

**Automate:** build on main; retention policy; block untags of digests still referenced.

---

## Exercises

1. **Dummy:** Why is `marketplace-api:${{ github.sha }}` safer for prod than `:latest`?
2. **Working:** Sketch `needs: verify` image job and the tag you’d put in a Deployment.
3. **CTO memo:** Rebuild from source on the PaaS vs pull CI image — pick one.

## Related

- [CI-01 Pipeline](CI-01-pipeline-anatomy.md) · [CI-02 Lint/type/test](CI-02-lint-type-test.md) · next [CI-04 Environments](CI-04-environments-secrets.md)
- [PL-02 Dockerfile](../05-platform-infra/PL-02-dockerfile.md) · [PL-10 GitOps](../05-platform-infra/PL-10-gitops.md)
