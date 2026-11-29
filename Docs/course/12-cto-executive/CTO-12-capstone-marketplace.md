# CTO-12 — Capstone: 6-month marketplace eng strategy

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Strategy · org · portfolio · build/buy · FinOps · risk · board pack |
| Prereqs | [CTO-01](CTO-01-cto-owns.md)→[CTO-09](CTO-09-board-ceo.md) · [SA-14](../01-system-architecture/SA-14-capstone-c4-adr.md) · Phase 5–8 cores helpful |
| Related Docs | [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) · [`../../tech-space/decisions/`](../../tech-space/decisions/README.md) · [`../TRACKS.md`](../TRACKS.md) · [`../PLAN.md`](../PLAN.md) |

## Learning outcomes

- Produce a **6-month eng strategy pack** a CEO could fund: architecture shape, org, portfolio, spend, risk, asks.
- Keep the plan aligned to this blueprint’s **modular monolith + boring platform** defaults.
- Show **kill criteria, revisit triggers, and non-goals** — not a fantasy transformation roadmap.
- Self-grade against a rubric so Phase 9 (and the career course CTO track) can close.

---

## 1. Dummy

The capstone proves you can **run the company through technology** for half a year — not only draw boxes.

```mermaid
flowchart TB
  Outcomes[Business outcomes] --> Arch[Architecture shape]
  Outcomes --> Org[Org + hiring]
  Outcomes --> Portfolio[Bets + kills]
  Arch --> Board[Board / CEO pack]
  Org --> Board
  Portfolio --> Board
  Risk[Risk + FinOps] --> Board
```

**Why it exists:** CTO-01…09 are tools; this is the integrated artifact.

---

## 2. When to use / when not

| Do this capstone when | Skip or miniaturize when |
|-----------------------|--------------------------|
| You finished waves 9.1–9.3 | You only want one ADR (use [SA-14](../01-system-architecture/SA-14-capstone-c4-adr.md)) |
| You need a fundable 6-month plan | Pure IC deep-dive with no org/cost |

**When not:** rewriting the plan into microservices/multi-region theater that contradicts [project-blueprint](../../tech-space/project-blueprint.md) without measured triggers.

---

## 3. Working — scenario & reference plan

### Scenario (fixed for the course)

```text
Product: FA+EN marketplace (listings → inquiry/order path)
Stage: 3 → ~6–7 eng over 6 months; one region; first paying trust
You: CTO / player-coach → light strategy CTO
Constraint: modular monolith; managed Postgres; PaaS (or thin K8s only if skills exist)
```

### Reference architecture (do not silently replace)

```mermaid
flowchart TB
  Web["apps/web — Next.js"]
  Mobile["apps/mobile — later"]
  API["apps/api — Hono /v1"]
  Dom["packages/domain + application"]
  C["packages/contracts"]
  DB["packages/db adapters"]
  PG[(Managed Postgres)]
  Pay[PSP — buy]
  Web --> API
  Mobile -.-> API
  API --> Dom
  API --> C
  Web --> C
  API --> DB --> PG
  API --> Pay
```

Trust: browser untrusted; API authorizes; DB via ports ([ADR 0002](../../tech-space/decisions/0002-database-adapters.md)).

### Reference principles (cite or adapt)

| # | Principle |
|---|-----------|
| 1 | Domain independent of Hono/Next/SQL |
| 2 | UI is not the security boundary |
| 3 | Contracts live in `packages/contracts` |
| 4 | Boring compute until pain is measured |
| 5 | Ship vertical slices; decide in writing |
| 6 | Reliability is a product feature (SLO on money path) |

### Reference org (months 0–6)

```text
M0–M2: 1 stream squad (API-leaning senior + web + you)
M3–M4: + mid (mentored); shared “platform” duties part-time
M5–M6: + hire only if bet funded (mobile OR second stream) — not both
No dedicated platform team yet ([CTO-04](CTO-04-org-design.md))
```

### Reference portfolio (exploit / enable / explore / obligatory)

| Bet | Type | Window | Kill / success |
|-----|------|--------|----------------|
| Listings CRUD + authz tests | Exploit | M1 | Cross-tenant tests green |
| Orders + idempotency + PSP webhooks | Exploit | M2–M3 | Checkout SLO draft met in staging |
| Digest CI → staging → prod | Enable | M1–M2 | Rollback drill < 15 min |
| Structured logs + RED + requestId | Enable | M2 | MTTR path exists |
| Preview envs for web | Enable | M3 | Optional if PR UX pain |
| Search relevance spike | Explore | M4 | 2-week spike; kill if no lift |
| Capacitor shell | Explore | M5–M6 | Only if web conversion proves channel |
| Backups restore drill | Obligatory | M2 | Dated evidence |
| Secrets/OIDC hygiene | Obligatory | M1 | No long-lived cloud keys in CI |

### Build / buy (locked sketch)

| Build | Buy |
|-------|-----|
| Domain, Hono API, Next UX, contracts | Managed Postgres, PaaS/host, PSP, email |
| Authz rules | IdP *or* careful sessions — ADR required ([CTO-03](CTO-03-build-vs-buy.md)) |

### 6-month timeline (milestones)

```text
M1  Monorepo golden path · listings slice · authn/authz · CI verify
M2  Orders path · PSP sandbox · backups drill · logs/RED baseline
M3  SLO on checkout/listings · DORA weekly · first board pack
M4  Hardening (CFR, supply chain) · optional search spike
M5  Capacity/FinOps review · hire decision gate
M6  Capstone review: kill/double-down · update non-goals · CEO memo
```

### FinOps envelope (illustrative)

```text
People: majority of burn
Cloud+SaaS: tagged prod/non-prod; monthly budget alert
Optimize: preview TTL, right-size PaaS — not “delete staging”
Narrate unit trend directionally by M3 ([CTO-07](CTO-07-finops.md))
```

### Top risks (treatments)

| Risk | Treatment |
|------|-----------|
| IDOR / tenant leak | Mitigate — authz matrix in CI |
| Bad deploy | Mitigate — digests + rollback drill |
| Data loss | Mitigate — backup restore evidence |
| Single region | Accept — revisit on revenue/HA trigger |
| Key-person | Mitigate — ADRs + mentoring |

---

## 4. Rich — your deliverables

Produce **your** pack (adapt the reference; do not paste blindly). Store under e.g. `Docs/local/` or a PR — course does not require merging secrets.

### Deliverable A — One-page strategy

Outcomes · principles (≤7) · non-goals · architecture one-liner · 6-month north star.

### Deliverable B — C4 L1 + L2

Reuse/adapt [SA-14](../01-system-architecture/SA-14-capstone-c4-adr.md); mark externals (PSP, email, IdP).

### Deliverable C — Org + hiring plan

Squad shape · levels · sequence · 90-day success for next hire ([CTO-05](CTO-05-hiring-leveling.md)).

### Deliverable D — Portfolio table

≥6 bets across exploit/enable/explore/obligatory with kill criteria ([CTO-02](CTO-02-tech-strategy.md)).

### Deliverable E — Risk register + FinOps note

Top 5 risks with treatments ([CTO-08](CTO-08-risk-compliance.md)) · spend owners + one optimization ([CTO-07](CTO-07-finops.md)).

### Deliverable F — Board / CEO packet

BLUF · options if any decision · metrics set · ask ([CTO-09](CTO-09-board-ceo.md)).

### Deliverable G — ADR

One **new** Proposed ADR (e.g. PaaS default, IdP vs sessions, modular monolith until trigger, BFF policy).

### Rubric (self-grade)

| Criterion | Pass bar |
|-----------|----------|
| Blueprint alignment | No silent microservices/multi-region year-1 |
| Integrated | Strategy, org, portfolio, risk, cost, narrative all present |
| Kill criteria | Every explore/enable bet has one |
| Evidence hooks | Tests/SLO/DORA/backup called out |
| Exec clarity | Non-eng can restate BLUF + ask |
| Writing quality | Specific to marketplace; no generic MBA fog |

Score each 0–2; **pass ≥ 10/12**.

### Failure modes

| Failure | Fix |
|---------|-----|
| Roadmap of features only | Add principles, non-goals, kills |
| Org chart without architecture | Tie to packages/streams |
| Perfect plan, zero revisit triggers | Add “when we revisit K8s/mobile/region” |

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Capstone use | Fundraising, annual planning, or personal portfolio proof |
| Living doc | Revisit at M3 and M6 — strategy is not marble |
| Course close | Optional depth: [CTO-10](README.md) / [CTO-11](README.md); career tracks in [TRACKS](../TRACKS.md) |

**Executive one-liner (reference):** “For six months we ship a trustworthy marketplace on a modular monolith, buy undifferentiated heavy lifting, staff one stream team, and spend on reliability and authz before fashion.”

**Alternatives considered (and rejected for year-1):** microservice split; K8s-first; multi-region active-active; building payments/email; platform team of one.

---

## Exercises

1. **Dummy:** Name the seven deliverables A–G.
2. **Working:** Fill your portfolio table with kill criteria (do not copy the reference verbatim).
3. **CTO memo:** Write Deliverable F (board packet) in ≤1 page.

## Related

- [CTO-01](CTO-01-cto-owns.md)→[CTO-09](CTO-09-board-ceo.md) · [SA-14 C4+ADR](../01-system-architecture/SA-14-capstone-c4-adr.md)
- [project-blueprint](../../tech-space/project-blueprint.md) · [decisions](../../tech-space/decisions/README.md) · [PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)

---

## Phase 9 / course CTO track exit

After CTO-01–CTO-09 and this capstone you can: operate as a stage-fit CTO across strategy, org, vendors, cost, risk, and exec narrative — and produce a fundable 6-month plan for this marketplace blueprint.

**Phase 9 complete.** Optional later: CTO-10 (innovation vs exploitation), CTO-11 (multi-product/region).

**Career course:** return to [`../TRACKS.md`](../TRACKS.md) · deepen via [`../../knowledge/COURSE.md`](../../knowledge/COURSE.md) · build via [`../../walkthrough/`](../../walkthrough/README.md).
