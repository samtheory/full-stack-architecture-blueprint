# PD-07 — Incident management roles

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Severity · Incident Commander · comms · rollback · handoff |
| Prereqs | [OBS-05 SLOs](../08-observability/OBS-05-slos-error-budgets.md) · [CI-06 Releases](../06-cicd/CI-06-release-strategies.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) |
| Related Docs | [OBS-01 Triad](../08-observability/OBS-01-logs-metrics-traces.md) · [PD-08 Postmortems](README.md) · [SEC-11 Breach](../07-security/README.md) |

## Learning outcomes

- Run an incident with clear **roles** — especially Incident Commander (IC).
- Classify **severity** and choose restore actions (rollback, flag, mitigate).
- Keep **comms** separate from debugging so customers and execs get facts.
- Hand off cleanly and feed **MTTR / CFR** honestly ([CI-09](../06-cicd/CI-09-dora-metrics.md)).

---

## 1. Dummy

An incident is a **user-visible reliability or security event** that needs coordinated response — not a silent Slack panic.

```mermaid
flowchart TB
  Detect[Detect / page] --> IC[IC named]
  IC --> Mitigate[Mitigate / rollback]
  IC --> Comms[Comms updates]
  Mitigate --> Stable[Stable]
  Stable --> Handoff[Handoff / postmortem]
```

**Why it exists:** heroics without roles duplicate work and extend outages.

---

## 2. When to use / when not

| Declare an incident when | Keep as a ticket when |
|--------------------------|-----------------------|
| SLO burn / user-facing outage | Single user niche bug |
| Data loss / security suspicion | Cosmetic UI glitch |
| Payments / auth broken | Planned maintenance (use maintenance comms) |

**When not:** paging the company for a staging-only blip — protect on-call signal ([OBS-06](../08-observability/README.md)).

---

## 3. Working

### Roles (small team can dual-hat carefully)

| Role | Owns |
|------|------|
| **Incident Commander (IC)** | Decision tempo, priorities, “are we stable?”, who speaks |
| **Tech lead / resolver** | Debugging, deploy/rollback, flags |
| **Comms** | Status page / stakeholder updates — facts only |
| **Scribe** | Timeline for postmortem |
| **Specialist** | DB, auth, payments — called by IC |

IC should **not** be deep in the debugger if someone else can resolve — IC keeps the room oriented.

### Severity sketch (tune for marketplace)

| Sev | Example | Response |
|-----|---------|----------|
| Sev1 | Checkout down for all; data breach suspected | Immediate IC + exec notify |
| Sev2 | Listings search broken; major degradation | IC; business-hours+ on-call |
| Sev3 | Single region latency; workaround exists | Timed response |
| Sev4 | Minor; track in backlog | No page |

Security events may follow [SEC-11](../07-security/README.md) checklist when written — treat as Sev1 until cleared.

### First 15 minutes

```text
1. Name IC in the channel
2. State: symptom, scope, Sev (hypothesis OK)
3. Stabilize: rollback digest / flag off / disable broken path
   ([CI-06](../06-cicd/CI-06-release-strategies.md))
4. Grab requestId / deploy digest / dashboard links
   ([OBS-01](../08-observability/OBS-01-logs-metrics-traces.md))
5. Comms: “investigating / mitigating / monitoring”
6. Only then deep-dive root cause
```

Restore **before** root-cause perfection — MTTR cares about healthy service.

### Comms cadence

| Audience | Cadence |
|----------|---------|
| Eng channel | Continuous working notes |
| Status / support | Every 15–30 min while Sev1/2 |
| Exec | On Sev1 declare + major state changes |

Never invent ETA; say next update time.

### Handoff & close

```text
- Symptom gone / SLO recovering
- Watch window agreed
- Owner for postmortem ([PD-08](README.md))
- Tag deploy digest if change-related (CFR)
```

### Worst vs best

```text
❌ Everyone SSHs prod; no IC; contradictory tweets
✅ IC, rollback, one comms voice, timeline
❌ Root-causing for an hour while checkout burns
✅ Mitigate first; learn second
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| IC also only debugger | Dual-hat only if team size forces; name backup |
| No severity guide | Publish this table in runbook |
| Blame in channel | Facts now; blameless postmortem later |
| Forgotten customer impact | Comms role mandatory on Sev1/2 |

### Tie to telemetry & delivery

| Signal | Use in incident |
|--------|-----------------|
| RED / burn | Declare & prioritize ([OBS-03](../08-observability/OBS-03-red-use-metrics.md), [OBS-05](../08-observability/OBS-05-slos-error-budgets.md)) |
| Traces / logs | Find blast radius |
| Prior digest | Rollback target |
| CFR / MTTR | Measure after ([CI-09](../06-cicd/CI-09-dora-metrics.md)) |

### Drills

Practice rollback and IC naming in staging — don’t first-learn during Sev1.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Culture | Incidents are system lessons, not trials |
| Staffing | On-call must have rollback rights and runbooks |
| Exec | Want impact, ETA-of-update, and decision needs — not stack traces |

**ADR triggers:** severity definitions · status-page vendor · mandatory IC training.

**Automate:** page on SLO burn; template incident channel topic; link deploy digests.

**Narrative:** “We restore first, communicate clearly, and learn in writing.”

---

## Exercises

1. **Dummy:** Name three incident roles and what IC owns.
2. **Working:** First-15-minutes checklist for “POST /v1/orders returns 500 after deploy.”
3. **CTO memo:** Sev1 comms rules for a marketplace with non-technical founders.

## Related

- [PD-01 Tech spec](PD-01-tech-spec.md) · [PD-05 Estimation](PD-05-estimation.md) · [PD-08 Postmortems](README.md)
- [CI-06 Releases](../06-cicd/CI-06-release-strategies.md) · [CI-09 DORA](../06-cicd/CI-09-dora-metrics.md) · [OBS-05 SLOs](../08-observability/OBS-05-slos-error-budgets.md)

---

## Wave 8.1 exit

After PD-01, PD-02, PD-03, PD-05, and PD-07 you can: write a tech spec, record sticky ADRs, run RFCs/design reviews, estimate with ranges under uncertainty, and command an incident to restore service.

**Next:** Phase 8.2 — Soft skills (`implement Phase 8 wave 8.2`) · PD-04/06/08–10 in later delivery waves.
