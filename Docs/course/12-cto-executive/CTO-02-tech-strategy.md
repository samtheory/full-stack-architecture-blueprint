# CTO-02 — Tech strategy, principles & portfolio

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Principles · bet portfolio · kill criteria · roadmap vs strategy |
| Prereqs | [CTO-01](CTO-01-cto-owns.md) · [PD-05 Estimation](../10-product-delivery/PD-05-estimation.md) · [SA-02 NFRs](../01-system-architecture/SA-02-nfrs.md) |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../../tech-space/decisions/`](../../tech-space/decisions/README.md) · [CTO-03 Build vs buy](CTO-03-build-vs-buy.md) · [PD-06 Roadmaps](../10-product-delivery/README.md) |

## Learning outcomes

- Write a **tech strategy** that serves company outcomes — not a tool wishlist.
- Publish a short set of **engineering principles** that guide ADRs and reviews.
- Manage a **portfolio of bets** (exploit / explore / enable) with kill criteria.
- Distinguish **strategy** (choices and trade-offs) from a feature roadmap.

---

## 1. Dummy

Strategy is **what we will do, what we won’t, and why that wins** — under constraints.

```mermaid
flowchart TB
  Outcomes[Business outcomes] --> Principles[Eng principles]
  Principles --> Portfolio[Bet portfolio]
  Portfolio --> ADRs[ADRs / specs]
  Portfolio --> Kill[Kill / double-down]
```

**Why it exists:** without strategy, every RFC is a random walk and every hire invents a new stack.

---

## 2. When to use / when not

| Refresh strategy when | Don’t rewrite strategy when |
|-----------------------|-----------------------------|
| Stage change, new market, major incident pattern | Every sprint planning |
| Portfolio overcrowded / no kills | Someone wants a fashionable tool |
| Fundraising / board narrative needed | Pure tactical bug burn-down |

**When not:** a 40-page strategy nobody can quote — prefer one pager + principles + portfolio table.

---

## 3. Working

### Year-1 marketplace strategy sketch (this blueprint)

```text
Outcome: ship trustworthy listings + orders in one region
Approach: modular monolith · Hono API · Next web · Capacitor later
Data: ports + adapters; managed Postgres in cloud; libSQL local teach path
Compute: boring PaaS (or thin K8s if skills exist) — ADR required
Delivery: digest promote, RED/SLO on money paths, DORA honesty
Explicit non-goals (year-1): microservices mesh, multi-region active-active,
  custom orchestrator, resume-driven platform rewrite
```

Aligns with [project-blueprint](../../tech-space/project-blueprint.md) and existing ADRs ([0001](../../tech-space/decisions/0001-monorepo-tooling.md)–[0003](../../tech-space/decisions/0003-package-scope-and-boundaries.md)).

### Engineering principles (example set)

| Principle | Implies |
|-----------|---------|
| Domain independent of frameworks | Rules in `packages/domain` / application |
| UI is not the security boundary | Hono authz + tests ([SEC-02](../07-security/SEC-02-authn-authz.md)) |
| Contracts are a package | Zod shared ([QA-04](../09-quality-testing/QA-04-contract-tests.md)) |
| Prefer boring until pain is measured | PaaS before K8s ([PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)) |
| Ship slices; decide in writing | Specs/ADRs/RFCs (Phase 8) |
| Reliability is a product feature | SLOs + error budgets ([OBS-05](../08-observability/OBS-05-slos-error-budgets.md)) |

Principles must be **testable in review** (“does this PR violate X?”).

### Portfolio of bets

| Type | Meaning | Marketplace examples |
|------|---------|----------------------|
| **Exploit** | Improve core money path | Checkout latency, listing SEO |
| **Explore** | Small option-creating bets | New search approach spike |
| **Enable** | Delivery/platform leverage | Contract CI, observability, auth hardening |
| **Obligatory** | Risk/compliance must-dos | Backups, secrets, dependency audit |

| Bet | Size | Kill criterion |
|-----|------|----------------|
| Canary for API | M | No RED signal after 2 tries → drop |
| Vector search spike | S | No relevance lift in 2 weeks → stop |
| Split “notifications” service | L | Reject until monolith pain proven |

Capacity rule of thumb: most capacity on **exploit + obligatory**; protect a thin **explore** slice; never zero **enable** or delivery dies.

### Strategy vs roadmap

| Strategy | Roadmap |
|----------|---------|
| Choices & non-goals | Ordered features/dates |
| Stable for a quarter+ | Changes with learning |
| Owned with CEO | Owned with product/eng leads |

Roadmaps without strategy become a queue of promises ([PD-05](../10-product-delivery/PD-05-estimation.md)).

### Worst vs best

```text
❌ Strategy = “adopt Kubernetes, Kafka, and AI”
✅ Strategy = outcomes, principles, portfolio, non-goals
❌ Every idea stays forever
✅ Kill criteria written when the bet starts
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Principles as posters | Enforce in PR/RFC; cite in ADRs |
| Explore eats the company | Cap % capacity; time-box |
| No enable investment | Error budget / DORA forces the conversation |
| Strategy secret to CTO | Publish one-pager; teach in onboarding |

### Review cadence

| Cadence | Action |
|---------|--------|
| Monthly | Portfolio health (kill/double-down) |
| Quarterly | Principles + non-goals revisit |
| On incident cluster | Strategy patch if systemic |

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Board | Strategy = how tech creates advantage + what we refuse |
| Team | Principles beat micromanagement |
| Capital | Portfolio is how you spend eng attention |

**ADR triggers:** changing a principle; killing a major platform bet; adopting a new “standard” stack piece.

**Automate:** portfolio board; link bets to ADRs/specs; DORA/SLO dashboards as strategy sensors.

**Executive one-liner:** “We win by shipping a trustworthy marketplace on a boring core — and we only add complexity when metrics demand it.”

---

## Exercises

1. **Dummy:** Strategy vs roadmap in one sentence each.
2. **Working:** Fill a 4-row portfolio table (exploit/explore/enable/obligatory) for the next quarter.
3. **CTO memo (½ page):** Year-1 principles (5) + two explicit non-goals for this blueprint’s product.

## Related

- [CTO-01 What CTO owns](CTO-01-cto-owns.md) · [CTO-03 Build vs buy](CTO-03-build-vs-buy.md) · [CTO-10 Innovation](README.md)
- [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md) · [PD-10 Portfolio](../10-product-delivery/README.md)
