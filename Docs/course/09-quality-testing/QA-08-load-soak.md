# QA-08 — Load & soak basics

| Field | Value |
|-------|--------|
| Category | 09-quality-testing |
| Status | `complete` |
| Stack | k6 / vegeta / autocannon · staging · SLOs · soak |
| Prereqs | [QA-01](QA-01-testing-pyramid.md) · [OBS-03](../08-observability/OBS-03-red-use-metrics.md) · [OBS-05](../08-observability/OBS-05-slos-error-budgets.md) · [SA-10](../01-system-architecture/SA-10-capacity.md) |
| Related Docs | [CI-05 Previews](../06-cicd/CI-05-preview-envs.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [PL-06 Deployments](../05-platform-infra/PL-06-deployments-services.md) |

## Learning outcomes

- Distinguish **load**, **stress**, and **soak** tests — and when each is worth running.
- Drive load against **staging** with production-like config, not a laptop Compose as gospel.
- Tie results to **RED metrics and SLOs** (p95, error rate) — not vanity RPS screenshots.
- Keep load **out of default PR CI**; schedule it where it informs capacity and releases.

---

## 1. Dummy

Load testing asks: **does the system stay within SLO when traffic rises?** Soak asks: **does it stay OK over time?**

```mermaid
flowchart LR
  Gen[Load generator] --> Staging[Staging API]
  Staging --> Metrics[RED / USE]
  Metrics --> Verdict{Within SLO?}
```

**Why it exists:** unit tests don’t find connection-pool exhaustion or memory leaks at hour three.

---

## 2. When to use / when not

| Run load/soak when | Skip when |
|--------------------|-----------|
| Before big launches / sales | Every docs PR |
| After capacity or query changes | No metrics/SLO baseline yet |
| Validating horizontal scale assumptions | Hitting **production** without explicit approval |

**When not:** DDoS’ing prod to “see what happens”; load testing without auth/rate-limit realism.

---

## 3. Working

### Vocabulary

| Kind | Goal |
|------|------|
| **Load** | Expected peak (e.g. N RPS) — pass if SLO holds |
| **Stress** | Push past peak — find breaking point / degradation mode |
| **Soak** | Moderate load for hours — leaks, disk, pool creep |
| **Spike** | Sudden jump — autoscaling / queue behavior |

### Year-1 recipe (marketplace)

```text
1. Pick one journey: GET /v1/listings or POST /v1/orders
2. Script with realistic headers/auth (test users)
3. Ramp to target RPS over minutes
4. Watch: error rate, p95, DB pool USE ([OBS-03](../08-observability/OBS-03-red-use-metrics.md))
5. Compare to SLO ([OBS-05](../08-observability/OBS-05-slos-error-budgets.md))
6. Record digest + config in the report
```

### Tool sketch (k6-style)

```js
// conceptual — not pinned to a vendor
export const options = {
  stages: [
    { duration: "2m", target: 20 },
    { duration: "5m", target: 50 },
    { duration: "2m", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<300"],
  },
};
```

Thresholds should mirror **staging SLO proxies**, not fantasy numbers.

### Environment rules

| Do | Don’t |
|----|-------|
| Staging ≈ prod size class | Tiny Compose as capacity proof |
| Isolated test data / tenants | Trash shared staging for humans |
| Same image digest you’ll promote | Untagged local builds only |

### CI placement

```text
PR:     no full load (too slow/noisy)
main:   optional smoke load on label
nightly / pre-release: soak or peak load
```

Aligns with pyramid ([QA-01](QA-01-testing-pyramid.md)) and [CI-02](../06-cicd/CI-02-lint-type-test.md).

### Worst vs best

```text
❌ “We hit 10k RPS on localhost”
✅ Staging p95 under SLO at expected peak
❌ Load without RED dashboards
✅ Generator + metrics + written verdict
❌ Stress prod during business hours unannounced
✅ Scheduled window + abort criteria
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Generator saturates before API | More generator workers; verify client-side limits |
| Cache makes results rosy | Include cache-miss / write paths |
| Auth bottleneck skews results | Pre-issue tokens; measure API not IdP only |
| No baseline | Run once, save report, compare next change |

### Tie to releases

Canary abort metrics ([CI-06](../06-cicd/CI-06-release-strategies.md)) and load baselines share RED signals. A load regression is a **change-fail** candidate ([CI-09](../06-cicd/CI-09-dora-metrics.md)).

### Safety

- Respect rate limits and robots on third parties.
- Never point scripts at prod URLs from CI defaults.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Purpose | Capacity risk reduction — not a badge |
| Cadence | Before known peaks; after major data-path changes |
| Spend | Engineer time + staging cost vs outage cost |

**ADR triggers:** load in required CI · prod load testing policy · tool choice (k6 vs cloud).

**Automate:** nightly job + artifact report; alert if p95 regresses >X% vs baseline.

**Narrative:** “We prove the money path holds SLO at expected peak — before customers do.”

---

## Exercises

1. **Dummy:** Load vs soak in one sentence each.
2. **Working:** Draft thresholds for `GET /v1/listings` aligned to a 300ms p95 SLO.
3. **CTO memo:** Why load stays off default PR checks for this monorepo.

## Related

- [QA-01 Pyramid](QA-01-testing-pyramid.md) · [QA-03 Integration](QA-03-integration.md) · [QA-04 Contracts](QA-04-contract-tests.md)
- [OBS-03 RED/USE](../08-observability/OBS-03-red-use-metrics.md) · [OBS-05 SLOs](../08-observability/OBS-05-slos-error-budgets.md) · [SA-10 Capacity](../01-system-architecture/SA-10-capacity.md)

---

## Wave 7.3 / Phase 7 exit

After QA-01–QA-04 and QA-08 you can: shape a monorepo testing pyramid, unit-test domain seams, run DB/HTTP integration, lock web↔API contracts, and run basic load/soak against SLOs.

**Phase 7 complete** (7.1 security · 7.2 observability · 7.3 quality).

**Next course phase:** [Phase 8 — Product delivery + Soft skills](../PLAN.md#phase-8--product-delivery--soft-skills) (`implement Phase 8 wave 8.1`). Remaining QA-05–QA-07, QA-09–QA-10 in later quality waves.
