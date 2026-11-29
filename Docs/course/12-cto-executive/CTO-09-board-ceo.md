# CTO-09 — Board / CEO communication

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | BLUF · options · metrics that matter · asks · cadence |
| Prereqs | [CTO-01](CTO-01-cto-owns.md) · [CTO-07](CTO-07-finops.md) · [CTO-08](CTO-08-risk-compliance.md) · [SS-01](../11-soft-skills-leadership/SS-01-written-comms.md) |
| Related Docs | [CTO-02 Strategy](CTO-02-tech-strategy.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [OBS-05 SLOs](../08-observability/OBS-05-slos-error-budgets.md) · [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md) |

## Learning outcomes

- Brief CEO/board with **outcomes, options, risks, and asks** — not stack tourism.
- Pick a **small metric set** (delivery, reliability, cost, risk) that supports decisions.
- Separate **update**, **decision request**, and **incident narrative**.
- Hold a cadence that builds trust: no surprises, early bad news, clear ownership.

---

## 1. Dummy

Executives buy **clarity under uncertainty** — a recommendation they can accept, amend, or reject.

```mermaid
flowchart TB
  BLUF[Bottom line] --> Options[Options + recommendation]
  Options --> Evidence[Few metrics / risks]
  Evidence --> Ask[Decision / resources / time]
```

**Why it exists:** the best architecture dies in silence if the company can’t choose.

---

## 2. When to use / when not

| Elevate to CEO/board when | Keep in eng when |
|---------------------------|------------------|
| Capital, risk accept, strategy change | Library upgrade, routine RFC |
| Material incident / customer trust | Sev3 with workaround |
| Hiring plan / major vendor commit | Sprint prioritization inside envelope |

**When not:** weekly dump of Jira velocity as “strategy.”

---

## 3. Working

### Slide / memo skeleton (1–2 pages)

```text
1. BLUF — what’s true and what you recommend
2. Progress vs last period (outcomes, not activity)
3. Portfolio — top bets; one kill/double-down
4. Health — reliability + delivery (few numbers)
5. Cost — trend + one decision
6. Risk — top 3 + treatments
7. Ask — decision, money, hire, or time
8. Appendix — detail for those who want it
```

### Metric set (enough, not everything)

| Domain | Prefer | Avoid as headline |
|--------|--------|-------------------|
| Delivery | Deploy freq, lead time, CFR, MTTR ([CI-09](../06-cicd/CI-09-dora-metrics.md)) | Story points as truth |
| Reliability | SLO / error budget on checkout or listings ([OBS-05](../08-observability/OBS-05-slos-error-budgets.md)) | CPU graphs only |
| Cost | Unit trend + major drivers ([CTO-07](CTO-07-finops.md)) | Unexplained invoice PDF |
| Risk | Top risks + control status ([CTO-08](CTO-08-risk-compliance.md)) | Fear without owners |
| Product/tech | Bet outcomes (e.g. conversion, time-to-list) | Framework fashion |

### Decision request pattern

```text
Decision needed by: <date>
Context: <2–3 lines>
Options:
  A — … (cost, risk, time)
  B — … 
Recommendation: A because <interest>
If we wait: <cost of delay>
```

Examples: PaaS vs K8s ([PL-11](../05-platform-infra/PL-11-cto-compose-k8s-paas.md)); accept single-region; hire L4 API.

### Incident narrative (exec)

```text
Impact (users/money) → status (mitigating/stable)
What we did → what remains → next update time
No blame; no stack trace paste ([PD-07](../10-product-delivery/PD-07-incident-command.md))
```

### Cadence

| Audience | Cadence |
|----------|---------|
| CEO | Weekly BLUF written + ad-hoc decisions |
| Board | Monthly/quarterly packet |
| After Sev1 | Immediate + closeout note |

### Worst vs best

```text
❌ 40-slide architecture tour
✅ 1 page BLUF + options + ask
❌ Hide bad CFR until board day
✅ Early written risk; options ready
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Optimistic forecasts without ranges | [PD-05](../10-product-delivery/PD-05-estimation.md) language |
| Metrics theater | Tie each number to a decision |
| Surprises | Pre-wire bad news same day |
| Competing with VP Eng narrative | One eng story; align offline |

### Trust account

| Deposit | Withdrawal |
|---------|------------|
| Accurate ETAs-of-update | Missed commitments without notice |
| Kill a failing bet | Defending sunk cost |
| Clear “I was wrong” | Blame theater |

### Test seam

Rehearse a 5-minute board dry-run: can a non-eng repeat your BLUF and ask?

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Role | Translator of tech reality into company choice |
| Power | Recommendations, not hostage-taking |
| Ally | CEO partnership ([CTO-01](CTO-01-cto-owns.md)) — shared outcomes |

**ADR triggers:** board-level tech commitments; public SLAs; material risk accepts.

**Automate:** metric pack from dashboards; still write the narrative yourself.

**Board one-liner template:** “Here’s how tech is doing on outcomes, risk, and spend — and the one decision we need.”

---

## Exercises

1. **Dummy:** List four sections every exec tech update should have.
2. **Working:** Draft a decision request for “buy IdP vs build sessions” with two options.
3. **CTO memo (½ page):** Quarterly board BLUF for a year-1 marketplace (invent plausible numbers).

## Related

- [CTO-07 FinOps](CTO-07-finops.md) · [CTO-08 Risk](CTO-08-risk-compliance.md) · [CTO-02 Strategy](CTO-02-tech-strategy.md)
- [SS-01 Written comms](../11-soft-skills-leadership/SS-01-written-comms.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md)

---

## Wave 9.3 exit

After CTO-07–CTO-09 you can: narrate and steer eng cost (FinOps), run a living risk/compliance posture with insured decisions, and brief CEO/board with BLUF, options, and asks.

**Next:** [CTO-12 Capstone](CTO-12-capstone-marketplace.md) · optional CTO-10/11 later.
