# CTO-06 — Vendor & cloud management

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Vendor inventory · cloud accounts · IAM · renewals · concentration risk |
| Prereqs | [CTO-03 Build vs buy](CTO-03-build-vs-buy.md) · [CTO-04](CTO-04-org-design.md) · [PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) · [SEC-03](../07-security/SEC-03-secrets.md) |
| Related Docs | [CI-04 Environments](../06-cicd/CI-04-environments-secrets.md) · [CI-08 Supply chain](../06-cicd/CI-08-supply-chain.md) · [PL-08 Terraform](../05-platform-infra/PL-08-terraform-basics.md) · [CTO-07 FinOps](CTO-07-finops.md) |

## Learning outcomes

- Run a **vendor inventory** with owners, data class, renewals, and exit notes.
- Structure **cloud accounts/projects** for blast radius (dev/staging/prod).
- Govern access with **least privilege + OIDC** — not shared god keys.
- Manage concentration risk and renewals without drowning in enterprise theater.

---

## 1. Dummy

Vendors and clouds are **production dependencies with invoices** — treat them like critical path software.

```mermaid
flowchart TB
  App[Marketplace apps] --> Cloud[Cloud / PaaS]
  App --> Data[(Managed DB)]
  App --> SaaS[PSP · email · IdP · APM]
  Gov[Inventory + IAM + renewals] --> Cloud
  Gov --> SaaS
```

**Why it exists:** shadow SaaS and root cloud keys create outages and breaches money can’t easily undo.

---

## 2. When to use / when not

| Formalize vendor/cloud ops when | Keep lightweight when |
|---------------------------------|----------------------|
| Prod customer data or payments | Pure local Compose learning |
| Multiple paid tools / seats | One free-tier experiment with kill date |
| More than one eng with cloud access | Solo laptop prototypes |

**When not:** six-month RFP for a $50/mo tool — use [CTO-03](CTO-03-build-vs-buy.md) thresholds.

---

## 3. Working

### Vendor inventory (minimum columns)

| Field | Example |
|-------|---------|
| Vendor / product | Stripe, Neon, Vercel, GitHub |
| Capability | Payments, Postgres, web host, SCM/CI |
| Owner (A) | Named eng |
| Data class | PII / payment / none |
| Auth | SSO / OIDC / shared user (bad) |
| Monthly/annual $ | … |
| Renewal date | … |
| Exit note | Export + port adapter? |
| ADR link | If material |

Review quarterly; before renewals of material spend.

### Cloud account shape (year-1)

```text
Separate: prod vs non-prod (billing + IAM blast radius)
Optional: sandbox for spikes
CI deploys via OIDC roles — not long-lived access keys ([CI-04](../06-cicd/CI-04-environments-secrets.md))
Foundation in Terraform when stable ([PL-08](../05-platform-infra/PL-08-terraform-basics.md) / [PL-09](../05-platform-infra/PL-09-terraform-modules.md))
```

PaaS vs K8s still follows [PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) — this lesson is **how you operate** the choice.

### IAM & secrets posture

| Do | Don’t |
|----|-------|
| SSO + least privilege roles | Shared `admin@` mailbox user |
| Short-lived CI creds (OIDC) | Permanent AKIA in GitHub secrets |
| Break-glass documented | Every eng is root in prod |
| Secret manager / platform secrets | Secrets in tickets/Slack |

Align with [SEC-03](../07-security/SEC-03-secrets.md).

### Concentration risk

| Risk | Mitigation |
|------|------------|
| Single cloud region | RPO/RTO honesty ([DB-09](../04-data-stores/DB-09-backups-ha.md)); multi-region only when earned |
| Single PSP | Port + contractual exit; not dual-PSP day one unless needed |
| Single CI | Portable pipelines; image digests in registry you control |
| Key SaaS outage | Fail-closed UX; status page runbook |

### Supply chain overlap

Bought software still enters your **SBOM/audit** story ([CI-08](../06-cicd/CI-08-supply-chain.md)) — vendors are part of integrity risk.

### Worst vs best

```text
❌ 40 SaaS tools, no owners, root keys in chat
✅ Inventory + A owner + OIDC + renewal calendar
❌ “Cloud” = one shared account for prod and toys
✅ Prod isolation; sandbox for experiments
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Procurement bypass | Threshold policy ($ / data class) |
| Orphaned accounts after offboarding | Access review on exit |
| Bill shock | Budgets/alerts — depth in [CTO-07](CTO-07-finops.md) |
| Vendor acquisition changes ToS | Re-read data processing; ADR revisit |

### Operational cadence

| Cadence | Action |
|---------|--------|
| Monthly | Spend anomaly + access stubs |
| Quarterly | Inventory + least-privilege review |
| Annually | Material renewals + exit drills (export test) |

### Test seams

- Staging deploy with CI OIDC only (no human keys).
- Annual “can we export and stand up a spare?” for critical data stores.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Few vendors, strong owners, portable core |
| Negotiation | Multi-year only with exit + price protection |
| Narrative | Vendor risk is business continuity risk |

**ADR triggers:** primary cloud; PaaS; PSP; IdP; observability suite; any commit > agreed $.

**Automate:** SSO; budget alerts; secret scanning; offboarding checklist removes vendor seats.

**Board one-liner:** “We know our dependencies, who owns them, and how we leave if we must.”

---

## Exercises

1. **Dummy:** Why separate prod and non-prod cloud accounts?
2. **Working:** Fill an inventory row for managed Postgres + PSP for this marketplace.
3. **CTO memo:** OIDC-only CI policy — benefits and break-glass exception.

## Related

- [CTO-03 Build vs buy](CTO-03-build-vs-buy.md) · [CTO-04 Org](CTO-04-org-design.md) · [CTO-05 Staffing](CTO-05-hiring-leveling.md)
- [PL-11 Platform](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) · [CI-04 Environments](../06-cicd/CI-04-environments-secrets.md) · [SEC-03 Secrets](../07-security/SEC-03-secrets.md)

---

## Wave 9.2 exit

After CTO-04–CTO-06 you can: design stage-fit eng org shapes, plan hiring/leveling against portfolio bets, and govern vendors/cloud with inventory, IAM, and exit awareness.

**Next:** Phase 9.3 — FinOps, risk, board narrative (`implement Phase 9 wave 9.3`).
