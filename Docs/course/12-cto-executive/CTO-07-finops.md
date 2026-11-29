# CTO-07 — FinOps / cost narratives

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Unit economics · cloud spend · budgets · cost of delay · narratives |
| Prereqs | [CTO-02](CTO-02-tech-strategy.md) · [CTO-03](CTO-03-build-vs-buy.md) · [CTO-06](CTO-06-vendors-cloud.md) · [SA-10](../01-system-architecture/SA-10-capacity.md) helpful |
| Related Docs | [PL-11 PaaS/K8s](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) · [OBS-05 SLOs](../08-observability/OBS-05-slos-error-budgets.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [CTO-09 Board](CTO-09-board-ceo.md) |

## Learning outcomes

- Explain eng spend as **leverage** — people, cloud, vendors — against marketplace outcomes.
- Run lightweight **FinOps**: visibility, ownership, budgets/alerts, optimization loops.
- Distinguish **cheap infra** from **expensive delay** (and from false savings that burn reliability).
- Tell a cost story CEOs understand: unit cost, trend, decisions — not raw invoices.

---

## 1. Dummy

FinOps asks: **are we spending on purpose, and can we change the spend when the product changes?**

```mermaid
flowchart LR
  See[See spend] --> Own[Own it]
  Own --> Decide[Decide / optimize]
  Decide --> Narrate[Narrative to CEO]
```

**Why it exists:** cloud bills and headcount without a story become either panic cuts or silent waste.

---

## 2. When to use / when not

| Practice FinOps when | Don’t over-process when |
|----------------------|-------------------------|
| Paid cloud/SaaS in prod | Pure local Compose learning |
| Multiple vendors / envs | Single $20 tool with a kill date |
| Board asks “why eng burn?” | Optimizing pennies while checkout is down |

**When not:** “saving” by deleting staging and then shipping blind — reliability is also cost ([OBS-05](../08-observability/OBS-05-slos-error-budgets.md)).

---

## 3. Working

### Cost stack (marketplace)

| Bucket | Examples | Owner lens |
|--------|----------|------------|
| **People** | Salaries, contractors, recruiting | Largest lever — [CTO-05](CTO-05-hiring-leveling.md) |
| **Cloud / PaaS** | Compute, DB, bandwidth, previews | Tags + budgets ([CTO-06](CTO-06-vendors-cloud.md)) |
| **SaaS** | CI minutes, APM, email, IdP | Inventory renewals |
| **Opportunity** | Delay of revenue features | Portfolio ([CTO-02](CTO-02-tech-strategy.md)) |

### Year-1 visibility baseline

```text
1. One bill dashboard (cloud + top SaaS)
2. Tags/labels: env=prod|staging, service=api|web
3. Budget alerts at 50/80/100% of monthly envelope
4. Named A owner per major vendor row
5. Monthly 30-min “spend + decisions” with CEO/finance lite
```

### Unit economics sketches

| Metric | Use |
|--------|-----|
| Infra $ / active buyer or order | Trend, not vanity precision |
| CI $ / deploy or / eng | Catch Turbo/cache waste ([CI-07](../06-cicd/CI-07-monorepo-turborepo.md)) |
| Fully loaded eng $ / shipped bet | Portfolio honesty |

Don’t fake precision — **direction and decisions** matter more early.

### Optimize without self-harm

| Good saving | Bad saving |
|-------------|------------|
| Right-size PaaS; sleep non-prod | No backups / no staging |
| Preview TTL ([CI-05](../06-cicd/CI-05-preview-envs.md)) | Shared prod credentials for “savings” |
| Buy managed DB vs DIY HA theater | Skipping indexes then scaling vertically forever |
| Kill unused SaaS | Cutting observability that raises MTTR |

Boring compute ([PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)) is often the FinOps win vs premature K8s.

### Cost of delay

```text
“Deferring checkout fix saves 0 eng-weeks of ‘infra cleanup’
 but costs conversion + CFR/SLO burn ([CI-09](../06-cicd/CI-09-dora-metrics.md)).”
```

Put delay cost next to invoice savings in any cut proposal.

### Worst vs best

```text
❌ Forward CFO a raw AWS CSV
✅ Trend + drivers + 2 options + recommendation
❌ Cut reliability to hit a monthly number
✅ Envelope with error-budget / risk constraints
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| No tags → unownable spend | Mandatory tags on new resources |
| FinOps theater dashboards | Tie to monthly decisions |
| Eng vs finance warfare | Shared definitions; CTO narrates |
| Spot instances cargo-cult | Match workload; don’t break SLO |

### Cadence

| Cadence | Action |
|---------|--------|
| Weekly | Anomaly glance (alert-driven) |
| Monthly | Drivers + kill/optimize list |
| Quarterly | Unit trends + vendor renewals |

### Test seams

- Staging budget alert fires in a drill.
- Tag policy blocks untagged prod create (when IaC mature).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Job | Allocate capital to leverage; cut waste; protect reliability |
| Narrative | Cost is a strategy artifact ([CTO-09](CTO-09-board-ceo.md)) |
| Culture | Engineers see spend for what they own |

**ADR triggers:** reserved instances / savings plans · FinOps tooling · chargeback model.

**Automate:** budgets, anomaly detection, tag policies; not spreadsheet heroics.

**Board one-liner:** “We know unit cost trends and we spend on purpose — people first, boring infra second, vanity platform never.”

---

## Exercises

1. **Dummy:** Name the three main eng cost buckets.
2. **Working:** Propose two FinOps actions for “preview envs left on all month.”
3. **CTO memo:** Defend keeping staging spend to a cost-cutting CEO — five lines.

## Related

- [CTO-06 Vendors](CTO-06-vendors-cloud.md) · [CTO-08 Risk](CTO-08-risk-compliance.md) · [CTO-09 Board](CTO-09-board-ceo.md)
- [CTO-02 Strategy](CTO-02-tech-strategy.md) · [PL-11 Platform](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)
