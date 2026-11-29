# CTO-03 — Build vs buy vs partner

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Differentiation · TCO · lock-in · exit · partner models |
| Prereqs | [CTO-02](CTO-02-tech-strategy.md) · [CTO-01](CTO-01-cto-owns.md) · [SEC-03 Secrets](../07-security/SEC-03-secrets.md) helpful |
| Related Docs | [PL-11 PaaS/K8s](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) · [DB-10 Engine pick](../04-data-stores/DB-10-cto-engine-pick.md) · [CI-08 Supply chain](../06-cicd/CI-08-supply-chain.md) · [CTO-06 Vendors](README.md) |

## Learning outcomes

- Decide **build / buy / partner** using differentiation, TCO, risk, and exit — not ideology.
- Keep **core marketplace domain** buildable; buy commodity capability.
- Negotiate **exit ramps** (data, APIs, portable images) before lock-in hardens.
- Record major choices as **ADRs** with revisit triggers.

---

## 1. Dummy

Every capability is a bet: **make it**, **rent it**, or **co-create it** — with eyes open on cost and control.

```mermaid
flowchart TB
  Need[Capability need] --> Diff{Differentiates us?}
  Diff -->|yes core| Build[Build / deeply own]
  Diff -->|commodity| Buy[Buy / SaaS / managed]
  Diff -->|ecosystem| Partner[Partner / integrate]
```

**Why it exists:** building everything is slow; buying everything is rent and regret; partnership without exit is capture.

---

## 2. When to use / when not

| Prefer **build** when | Prefer **buy** when | Prefer **partner** when |
|-----------------------|---------------------|-------------------------|
| Core domain rules (listings, orders, fees) | Email, payments rails, SMS, auth IdP | Channel/distribution, specialist ops |
| Differentiation / learning is the point | Commodity with strong incumbents | You need reach you can’t buy alone |
| Integration surface must stay thin | Compliance handled better by vendor | Co-marketing / co-support model |

**When not:** building a payments switch “for control” in year-1 with three engineers — buy a PSP and wrap a port.

---

## 3. Working

### Decision matrix

| Factor | Questions |
|--------|-----------|
| **Differentiation** | Would a customer pick us because *we* built this? |
| **TCO** | License + integration + ops + switching — 3-year view |
| **Time-to-value** | Spike calendar vs buy onboarding |
| **Risk** | Vendor failure, data residency, supply chain ([CI-08](../06-cicd/CI-08-supply-chain.md)) |
| **Exit** | Export data? Replace behind a port? |
| **Skills** | Do we have owners for build *and* for vendor? |

### Marketplace examples (this blueprint)

| Capability | Default stance | Why |
|------------|----------------|-----|
| Listing/order domain | **Build** | Core IP |
| HTTP API (Hono) | **Build** | Teaching + control; thin |
| Managed Postgres | **Buy** | HA/backup commodity ([DB-10](../04-data-stores/DB-10-cto-engine-pick.md)) |
| PaaS / cloud compute | **Buy** | Until K8s earned ([PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)) |
| Payments | **Buy** PSP + **build** webhook/idempotency adapters | PCI burden |
| Email/SMS | **Buy** | Commodity |
| Auth | **Buy** IdP *or* **build** session carefully | Stage/risk dependent — ADR |
| Observability backend | **Buy** or OSS+ops | Don’t build Datadog |
| Search (advanced) | Spike → buy or build | Kill criteria ([CTO-02](CTO-02-tech-strategy.md)) |

### Port pattern (keep exit alive)

```text
Application → PaymentPort → StripeAdapter
                         → FakeAdapter (tests)
Exit plan: new adapter; keep webhook/idempotency semantics
```

Same idea as DB ports ([ADR 0002](../../tech-space/decisions/0002-database-adapters.md)).

### Partner specifics

| Partner type | Watch |
|--------------|-------|
| Embed / white-label | Whose brand owns the customer? |
| Data sharing | Contracts, retention, DPA |
| Revenue share | Margin + support ownership |

Write exit and data ownership **before** launch marketing.

### Worst vs best

```text
❌ Build CMS, email, and Postgres ops in week one
✅ Build domain; buy commodity; wrap ports
❌ “Vendor lock-in is fine forever”
✅ Portable artifacts + contractual export
❌ Buy core pricing engine you can’t inspect
✅ Own fee rules; buy card rails
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Shadow IT SaaS sprawl | Vendor inventory; SSO; CTO approval thresholds |
| Build pride project | Portfolio kill criteria |
| No security review on buy | [SEC-04](../07-security/SEC-04-owasp-hono-next.md) / secrets ([SEC-03](../07-security/SEC-03-secrets.md)) |
| Contract without exit | Data export + API escrow terms |

### TCO sketch

| Build | Buy |
|-------|-----|
| Eng time + on-call + opportunity cost | Fees + integration eng + switching cost |
| Capex-like attention | Opex; negotiate annual |

Often **buy** wins on calendar; **build** wins when the capability *is* the product.

### Test seams

- Contract tests against the port, not the vendor SDK.
- Chaos: disable vendor in staging — does fail-closed behave?

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Buy commodity; build differentiation; partner for distribution |
| Governance | $X/year or data-class Y requires ADR + security review |
| Narrative | “We rent undifferentiated heavy lifting; we own the marketplace brain.” |

**ADR triggers:** first PSP, IdP, PaaS, observability vendor, any multi-year commit.

**Automate:** vendor list; renewal calendar; dependency/SBOM for bought components in CI.

**Board one-liner:** “Build-vs-buy is capital allocation — we track exit and TCO, not slogans.”

**Alternatives considered:** build-all (too slow); buy-all including domain (no moat); single cloud mega-suite (lock-in without ports).

---

## Exercises

1. **Dummy:** One sentence each — build, buy, partner.
2. **Working:** Matrix for “notifications” (in-app + email) for year-1 marketplace.
3. **CTO memo:** Recommend auth approach (build session vs buy IdP) with exit and revisit trigger.

## Related

- [CTO-01 What CTO owns](CTO-01-cto-owns.md) · [CTO-02 Tech strategy](CTO-02-tech-strategy.md) · [CTO-06 Vendors](CTO-06-vendors-cloud.md)
- [PL-11 Platform](../05-platform-infra/PL-11-cto-compose-k8s-paas.md) · [DB-10 Engines](../04-data-stores/DB-10-cto-engine-pick.md)

---

## Wave 9.1 exit

After CTO-01–CTO-03 you can: fit the CTO role to company stage, write tech strategy/principles/portfolio with kill criteria, and decide build vs buy vs partner with TCO and exit in mind.

**Next:** Phase 9.2 — Org design, staffing, vendors (`implement Phase 9 wave 9.2`).
