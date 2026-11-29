# CI-06 — Release strategies (rolling, canary, feature flags)

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | Rolling updates · canary · blue/green · feature flags · rollback |
| Prereqs | [CI-04](CI-04-environments-secrets.md) · [PL-06](../05-platform-infra/PL-06-deployments-services.md) · [CI-03](CI-03-build-artifacts.md) |
| Related Docs | [`../05-platform-infra/PL-10-gitops.md`](../05-platform-infra/PL-10-gitops.md) · [`../04-data-stores/DB-05-migrations.md`](../04-data-stores/DB-05-migrations.md) · [`../02-backend-hono-bun/BE-09-api-versioning.md`](../02-backend-hono-bun/BE-09-api-versioning.md) |

## Learning outcomes

- Choose **how** traffic moves to a new artifact: rolling, canary, blue/green, or flag-gated.
- Pair releases with **expand/contract** migrations so old and new code coexist.
- Define a **rollback** that is faster than “fix forward under panic.”
- Use **feature flags** to decouple deploy from release when risk is high.

---

## 1. Dummy

Shipping is two decisions: **put bits in prod** (deploy) and **turn the change on for users** (release).

```mermaid
flowchart TB
  Digest[Image sha-abc] --> Deploy[Deploy to cluster/PaaS]
  Deploy --> Strat{Strategy}
  Strat --> Roll[Rolling]
  Strat --> Canary[Canary % traffic]
  Strat --> BG[Blue/Green swap]
  Strat --> Flag[Flag off → gradual on]
```

**Why it exists:** big-bang cutovers amplify blast radius; strategies buy observation time.

---

## 2. When to use / when not

| Strategy | Prefer when | Avoid when |
|----------|-------------|------------|
| **Rolling** | Stateless API; default K8s Deployment | Need instant hard cut with zero mixed versions |
| **Canary** | High risk change; metrics available | No observability — flying blind |
| **Blue/green** | Need fast switch/rollback of whole fleet | Cost of double capacity unacceptable |
| **Feature flag** | Incomplete feature; % rollout; kill switch | Flag debt never cleaned up |

---

## 3. Working

### Rolling (default)

Kubernetes Deployment rolling update ([PL-06](../05-platform-infra/PL-06-deployments-services.md)): new pods Ready → old terminated. PaaS platforms often do equivalent.

```text
maxUnavailable: 0 · maxSurge: 1  → keep capacity during roll
```

### Canary

```text
1. Deploy sha-abc to 5% of pods / traffic
2. Watch error rate, latency, business KPIs
3. Ramp 25% → 50% → 100% or abort
```

Needs traffic splitting (Ingress/mesh/PaaS canary) + metrics ([observability track](../08-observability/README.md)).

### Blue / green

```text
Blue = current prod
Green = new digest full clone
Swap load balancer / Ingress to green
Keep blue warm for fast rollback
```

Cost: ~2× compute during the window.

### Feature flags

```ts
// application config — not a substitute for authz
if (flags.isEnabled("new-checkout", { userId })) {
  return newCheckoutFlow();
}
return legacyCheckoutFlow();
```

| Flag use | Example |
|----------|---------|
| Release | Enable listing redesign for 10% users |
| Ops | Disable expensive search under load |
| Experiment | A/B — with analytics |

Deploy dark (flag off) → enable gradually → remove flag code after.

### Migrations + releases

```text
Expand migration → deploy code that dual-writes/reads → 
backfill → switch reads → contract migration
```

Never deploy a breaking schema with rolling pods still on old code ([DB-05](../04-data-stores/DB-05-migrations.md), [BE-09](../02-backend-hono-bun/BE-09-api-versioning.md)).

### Rollback

| Layer | Action |
|-------|--------|
| **App** | Redeploy previous image digest (GitOps revert / PaaS rollback) |
| **Flag** | Flip off in seconds |
| **Schema** | Prefer forward fix; true down-migrations only if rehearsed |
| **Data** | Restore/PITR is last resort ([DB-09](../04-data-stores/DB-09-backups-ha.md)) |

### Worst vs best

```text
❌ Deploy Friday + breaking migration + no rollback digest
✅ Expand first; roll weekday; keep prior digest; flags for risky UX
❌ 50 standing flags forever
✅ Flag inventory + removal SLAs
❌ Canary without SLOs
✅ Abort rules: 5xx ↑ or p95 ↑ beyond threshold
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Mixed versions violate invariant | Expand/contract; sticky sessions only if required |
| Rollback to incompatible schema | Never contract before all pods new |
| Flag evaluates differently per node | Central flag service/config; consistent defaults |
| Hotfix skips CI | Still build artifact; shorten path; document |

### Sequence: safe listing change

```mermaid
sequenceDiagram
  participant CI
  participant Stage
  participant Prod
  CI->>Stage: digest D
  Stage->>Stage: smoke
  CI->>Prod: rolling/canary D
  Note over Prod: flag off or 10% on
  Prod->>Prod: metrics OK → 100%
```

### Test seams

- Staging practice canary abort.
- Rollback drill: previous digest restores `/health` + critical path.
- Flag default-safe when config service down (fail closed/open by design).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Rolling + good probes + prior digest |
| High risk | Canary or flags; don’t invent mesh on day one |
| Culture | Deploy ≠ release; measure change fail rate ([CI-09](CI-09-dora-metrics.md)) |

**ADR triggers:** adopting canary mesh · flag vendor · mandatory expand/contract · freeze windows.

**Automate:** deploy pipeline records digest; alert on canary abort; flag cleanup tickets.

**Cost:** blue/green and canary infra vs incident cost — buy strategy when blast radius is expensive.

---

## Exercises

1. **Dummy:** Deploy vs release — one sentence each.
2. **Working:** Pick a strategy for “rename listing price column” across rolling API pods.
3. **CTO memo:** Feature flags for all features vs only risky ones — policy in five lines.

## Related

- [CI-04 Environments](CI-04-environments-secrets.md) · [CI-05 Previews](CI-05-preview-envs.md) · next [CI-07 Monorepo pipelines](CI-07-monorepo-turborepo.md)
- [PL-06 Deployments](../05-platform-infra/PL-06-deployments-services.md) · [DB-05 Migrations](../04-data-stores/DB-05-migrations.md)
