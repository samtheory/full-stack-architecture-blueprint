# CI-05 — Preview / ephemeral environments

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | PR previews · ephemeral URLs · disposable data · cleanup |
| Prereqs | [CI-03](CI-03-build-artifacts.md) · [CI-04](CI-04-environments-secrets.md) · [PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) |
| Related Docs | [`../05-platform-infra/PL-10-gitops.md`](../05-platform-infra/PL-10-gitops.md) · [`../03-frontend-react-next/FE-04-next-app-router.md`](../03-frontend-react-next/FE-04-next-app-router.md) |

## Learning outcomes

- Spin a **short-lived environment per PR** for UI/API feedback before merge.
- Isolate **data and secrets** so previews can’t touch prod.
- Automate **create on open/sync** and **destroy on close/merge**.
- Know when previews are worth the cost vs staging-only.

---

## 1. Dummy

Every PR gets a temporary URL: “here’s your change running” — then it disappears.

```mermaid
sequenceDiagram
  participant Dev
  participant CI
  participant Preview
  Dev->>CI: open/update PR
  CI->>Preview: deploy image:pr-123
  Preview-->>Dev: https://pr-123.preview.example
  Dev->>CI: close PR
  CI->>Preview: destroy
```

**Why it exists:** reviewers click reality, not only screenshots; catch wiring bugs early.

---

## 2. When to use / when not

| Invest in previews when | Skip / simplify when |
|-------------------------|----------------------|
| Frequent UI/API UX review | Backend-only PRs with strong contract tests |
| Design/QA needs clickable builds | Team of 1; staging is enough |
| PaaS/preview product is cheap | Full K8s namespace per PR with no cleanup budget |

**When not:** preview that shares prod DB or prod Stripe live keys.

---

## 3. Working

### What a preview includes

| Layer | Typical choice |
|-------|----------------|
| **Web** | Next/Vercel-style preview or static/PaaS URL |
| **API** | Ephemeral service + unique hostname |
| **DB** | Ephemeral Postgres / branch DB / seed SQLite — **not** prod |
| **Secrets** | Preview-scoped keys; test mode payments |

### Lifecycle

```text
PR opened / synchronized
  → verify (CI-02)
  → build preview artifact (optional lighter tag)
  → provision/deploy preview
  → comment URL on PR
PR closed / merged
  → tear down preview + DB
```

### GitHub Actions sketch

```yaml
preview:
  if: github.event_name == 'pull_request'
  needs: verify
  environment:
    name: preview
    url: ${{ steps.deploy.outputs.url }}
  steps:
    - uses: actions/checkout@v4
    # deploy to PaaS preview / k8s namespace pr-${{ github.event.number }}
    - id: deploy
      run: echo "url=https://pr-${{ github.event.number }}.preview.example" >> "$GITHUB_OUTPUT"
    - uses: actions/github-script@v7
      with:
        script: |
          github.rest.issues.createComment({
            issue_number: context.issue.number,
            owner: context.repo.owner,
            repo: context.repo.name,
            body: `Preview: ${{ steps.deploy.outputs.url }}`
          })

# separate workflow on pull_request closed → destroy
```

### Data rules

| Do | Don’t |
|----|-------|
| Seed synthetic listings | Clone prod DB into every PR |
| Use Stripe test keys | Live chargeable keys |
| TTL + cleanup cron | Orphan namespaces forever |

### Monorepo tip

Preview **web + API** when the PR touches either; docs-only PRs can skip via path filters.

### Worst vs best

```text
❌ Preview pointed at prod DATABASE_URL
✅ Ephemeral DB + migrate expand-safe scripts ([DB-05](../04-data-stores/DB-05-migrations.md))
❌ No destroy on PR close
✅ Explicit cleanup job + TTL sweeper
❌ Manual “ask DevOps for a URL”
✅ Bot comments the link
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Cost explosion | Caps on concurrent previews; sleep scale-to-zero |
| Stale URL after push | Redeploy on each sync; pin comment update |
| Auth cookies leak across previews | Separate hosts; careful cookie Domain |
| Migration incompatible with shared schema | Per-PR DB; expand/contract discipline |

### Security

- Fork PRs: no org secrets; use `pull_request_target` only with extreme care.
- Preview envs are often world-readable — no real PII.

### Test seams

- Open PR → URL returns `/health` 200.
- Close PR → hostname gone within N minutes.
- Path filter: `Docs/**` only → no preview spend.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | Web preview first; API preview if PaaS makes it cheap |
| Cost | Track $ per PR; kill unused previews |
| Product | Faster review cycles beat perfect staging clones |

**ADR triggers:** preview vendor · shared vs branched DB · allowing fork previews.

**Automate:** PR comment; cleanup; budget alerts.

---

## Exercises

1. **Dummy:** Name two things a preview must never share with prod.
2. **Working:** Outline create + destroy triggers for `pr-42` API+web.
3. **CTO memo:** Preview every PR vs staging-only for a 4-person team — pick one.

## Related

- [CI-04 Environments](CI-04-environments-secrets.md) · [CI-06 Release strategies](CI-06-release-strategies.md)
- [CI-03 Artifacts](CI-03-build-artifacts.md) · [FE-04 App Router](../03-frontend-react-next/FE-04-next-app-router.md)
