# CI-09 — CTO: DORA metrics & change fail rate

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | Deployment frequency · lead time · change fail rate · MTTR · CI/CD telemetry |
| Prereqs | [CI-01](CI-01-pipeline-anatomy.md) · [CI-03](CI-03-build-artifacts.md) · [CI-06](CI-06-release-strategies.md) · [CI-08](CI-08-supply-chain.md) |
| Related Docs | [`../08-observability/README.md`](../08-observability/README.md) · [`../10-product-delivery/README.md`](../10-product-delivery/README.md) · [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [`../05-platform-infra/PL-11-cto-compose-k8s-paas.md`](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) |

## Learning outcomes

- Name and define the **four DORA metrics** without conflating vanity deploy counts with delivery health.
- Define **change fail rate** for *this* blueprint (failed prod change → hotfix/rollback/incident).
- Wire measurement to pipelines you already have: verify → artifact → promote → release → restore.
- Use metrics as a **management signal**, not a team scoreboard — and know when to ignore them.

---

## 1. Dummy

DORA asks four questions about how you ship:

```mermaid
flowchart LR
  DF[How often do we deploy?]
  LT[How long from commit to prod?]
  CFR[How often does a change hurt?]
  MTTR[How fast do we recover?]
```

**Why it exists:** “We have CI” is not the same as “we can change the product safely and often.” Metrics make the gap visible.

---

## 2. When to use / when not

| Use DORA when | Defer or soften when |
|---------------|----------------------|
| You already promote digests across envs ([CI-03](CI-03-build-artifacts.md), [CI-04](CI-04-environments-secrets.md)) | Pre-product / one engineer — qualitative is enough |
| You need a board/exec narrative for delivery risk | Replacing engineering judgment with a dashboard |
| Comparing *your* quarters over time | Ranking squads against each other for bonuses |
| Diagnosing “slow / scary / brittle” shipping | Optimizing only the easy metric (e.g. deploy spam) |

**When not:** inventing elaborate telemetry before you have immutable artifacts, required checks, and a rollback path ([CI-06](CI-06-release-strategies.md)).

---

## 3. Working

### The four metrics (operational definitions)

| Metric | Plain meaning | Blueprint measurement sketch |
|--------|---------------|------------------------------|
| **Deployment frequency** | How often *production* gets a new proven artifact | Count successful prod deploys of a digest (not every PR merge) |
| **Lead time for changes** | Time from commit (or PR merge) until that commit is in prod | `merge_at` → `prod_deploy_success_at` for the commit’s artifact |
| **Change failure rate** | % of prod deploys that cause a user-visible failure needing remediation | Deploys followed by rollback, hotfix, or Sev1/2 within a window |
| **Time to restore (MTTR)** | Time from detecting a bad change until service is healthy again | Incident open → rollback/flag-off/`/health` green |

Elite/high performers improve **all four together**. Faster deploys *with* rising fail rate is not a win.

### Change fail rate — nail the definition

Pick one policy and write it down (ADR or runbook):

```text
Failed change =
  prod deploy of digest D, then within N hours (e.g. 24–72):
    - rollback to prior digest, OR
    - emergency hotfix deploy for the same incident, OR
    - feature flag kill-switch for the released behavior, OR
    - incident Sev ≤ 2 attributed to that deploy
```

| Count as failure | Do **not** count as failure |
|------------------|-----------------------------|
| Canary abort after partial traffic (if you treat canary as prod) | Flaky CI on a branch that never reached prod |
| Rollback after 5xx spike | Preview env crash ([CI-05](CI-05-preview-envs.md)) |
| Hotfix for a bad migration | Planned maintenance window you scheduled |

**Formula:** `change_fail_rate = failed_prod_changes / prod_deploys` over the period.

### Lead time — where the clock runs

```text
commit → PR checks (CI-02) → merge → image (CI-03)
      → staging promote (CI-04) → prod release (CI-06)
```

Long lead time is usually **waiting** (reviews, manual approvals, weekly freeze), not compile minutes. Turbo remote cache ([CI-07](CI-07-monorepo-turborepo.md)) helps CI minutes; it does not fix approval theater.

### Deployment frequency — count the right event

```text
✅ Production environment deployment succeeded (digest promoted)
❌ “We merged 40 PRs” (batching can still be one deploy)
❌ Preview deploys (ephemeral — CI-05)
❌ Staging-only smoke
```

### MTTR — restore path before dashboards

You cannot improve restore time without a practiced path:

| Restore lever | Lesson |
|---------------|--------|
| Redeploy prior digest | [CI-03](CI-03-build-artifacts.md) · [CI-06](CI-06-release-strategies.md) |
| Flag off | [CI-06](CI-06-release-strategies.md) |
| Expand/contract migration reverse | [DB-05](../04-data-stores/DB-05-migrations.md) |
| Incident command | Phase 8 / product-delivery track |

### Minimal instrumentation (year-1)

No vendor required on day one:

```text
1. CI records: workflow_run_id, git_sha, image_digest, env, result, timestamp
2. Deploy job posts the same fields to a log or small table
3. Incident ticket links deploy_id / digest
4. Weekly script: DF, median lead time, CFR, median MTTR
```

Later: wire to observability ([08-observability](../08-observability/README.md)) so error budgets and DORA sit next to each other.

### How Phase 6 lessons feed the metrics

| Lesson | DORA lever |
|--------|------------|
| [CI-01](CI-01-pipeline-anatomy.md) | Clear stages → measurable timestamps |
| [CI-02](CI-02-lint-type-test.md) | Lower CFR via earlier failure |
| [CI-03](CI-03-build-artifacts.md) | Digests make DF/lead time honest |
| [CI-04](CI-04-environments-secrets.md) | Promote, don’t rebuild — shortens lead time risk |
| [CI-05](CI-05-preview-envs.md) | Catch UX breaks pre-prod — lowers CFR |
| [CI-06](CI-06-release-strategies.md) | Canary/flags → CFR + MTTR |
| [CI-07](CI-07-monorepo-turborepo.md) | Faster feedback → lead time |
| [CI-08](CI-08-supply-chain.md) | Fewer “unknown artifact” incidents |

### Worst vs best

```text
❌ Deploy 50×/day by skipping tests; celebrate DF only
✅ Smaller batches + required checks + stable CFR
❌ Punish teams for high CFR without fixing rollback
✅ Blameless review + digests + practiced restore
❌ Lead time = “CI green” and ignore days of waiting on approve
✅ Measure commit→prod, then attack the longest wait
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Gaming DF with no-op deploys | Count only digests that change runtime bits or config |
| CFR undefined → endless debate | ADR: failure criteria + window |
| MTTR measured as “ticket closed” | Prefer “service healthy / flag off / prior digest live” |
| One global DORA for web + batch jobs | Separate services/products with different risk |
| Metrics without SLOs | Pair with error budget (Phase 7–8 observability) |

### Cost sketch

| Investment | Pays for |
|------------|----------|
| Deploy event logging | All four metrics |
| Canary + flags | Lower CFR, faster MTTR |
| Preview envs | Lower CFR (shift left) |
| Supply-chain gates | Fewer integrity incidents |
| Fancy DORA SaaS | Optional after CSV/script works |

### Test seams

- Synthetic: deploy known-bad digest to staging → assert rollback drill time.
- Tag incidents with `deploy_digest`; audit sample quarterly for CFR accuracy.
- Lead-time unit test for the aggregation script (fixtures of timestamps).

### Targets (guidance, not gospel)

Use industry DORA clusters as **orientation**, then set *your* band:

| Signal | Healthy direction for this marketplace blueprint |
|--------|--------------------------------------------------|
| DF | Multiple prod deploys / week once past MVP (daily if small batch) |
| Lead time | Hours–days, not weeks of freeze |
| CFR | Low single digits %; spike → stop and fix system |
| MTTR | Minutes–hours with digest rollback; not “wait for next sprint” |

Exact elite thresholds change over research years — optimize trend + balance, not a blog post number.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Purpose | DORA is a **system health** readout for delivery, not an HR KPI |
| Year-1 | Log digest + env + time; weekly CFR + MTTR review in eng sync |
| Culture | Deploy ≠ release; celebrate recovery drills as much as ship velocity |
| Exec narrative | “We ship small, measure fail rate, restore by digest — not heroics” |

**ADR triggers:** adopting DORA vendor · changing CFR definition · tying bonuses to DF · mandatory freeze windows (expect lead time + CFR trade-offs).

**Automate:** annotate every prod deploy; link incidents to digests; dashboard four numbers + sample size.

**Board one-liner:** “Delivery risk is change fail rate and restore time; frequency without those two is vanity.”

**Alternatives considered:** only velocity story (reject); only uptime without change rate (incomplete); per-person deploy quotas (toxic).

---

## Exercises

1. **Dummy:** List the four DORA metrics in one line each.
2. **Working:** Given 20 prod deploys, 2 rollbacks, 1 flag kill-switch in 24h — compute CFR with the blueprint definition.
3. **CTO memo (½ page):** Propose year-1 measurement (events + owners + review cadence) and one anti-gaming rule.

## Related

- [CI-06 Release strategies](CI-06-release-strategies.md) · [CI-08 Supply chain](CI-08-supply-chain.md) · [CI-01 Pipeline anatomy](CI-01-pipeline-anatomy.md)
- [PL-11 Compose/K8s/PaaS](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) · [08 Observability](../08-observability/README.md) · [10 Product delivery](../10-product-delivery/README.md)

---

## Phase 6 exit

After CI-01–CI-09 you can: sketch a verify→artifact→promote pipeline, gate PRs, build immutable images, manage env secrets, use previews, choose release strategies, run Turbo-aware monorepo CI, harden supply chain, and defend delivery with DORA + change fail rate.

**Next course phase:** [Phase 7 — Security + Observability + Quality](../PLAN.md#phase-7--security--observability--quality) (`implement Phase 7 wave 7.1`).
