# OBS-07 — On-call & incident command intro

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | On-call rotation · IC · severity · handoff · PD-07 |
| Prereqs | [OBS-06](OBS-06-alerting.md) · [PD-07](../10-product-delivery/PD-07-incident-command.md) · [OBS-05](OBS-05-slos-error-budgets.md) |
| Related Docs | [SEC-11 Breach](../07-security/SEC-11-breach-checklist.md) · [SS-01 Comms](../11-soft-skills-leadership/SS-01-written-comms.md) |

## Learning outcomes

- Distinguish **on-call** (who wakes) from **incident command** (who coordinates).
- Use severity levels and handoffs so nights don’t become permanent.
- Link reliability alerts to human process ([PD-07](../10-product-delivery/PD-07-incident-command.md)).
- Know when a security incident path ([SEC-11](../07-security/SEC-11-breach-checklist.md)) takes over.

---

## 1. Dummy

```mermaid
flowchart LR
  Alert[Page] --> OC[On-call engineer]
  OC --> IC[Incident commander]
  IC --> Fixers[Fixers + comms]
```

**Why it exists:** without roles, everyone debugs and no one updates stakeholders.

---

## 2. When to use / when not

| Formal on-call | Skip / light |
|----------------|--------------|
| Prod with users | Solo hobby spike |
| Paid SLA / marketplace money path | Pre-launch with no traffic |

---

## 3. Working

| Role | Owns |
|------|------|
| On-call | First response, triage, escalate |
| IC | Timeline, decisions, comms cadence |
| Comms | Status to users/stakeholders |

### Severity sketch

| Sev | Example |
|-----|---------|
| SEV1 | Checkout down |
| SEV2 | Search degraded |
| SEV3 | Non-critical admin tool |

### Worst vs best

```text
❌ Heroics without handoff notes
✅ Timeline doc + clear IC + follow-up tickets
```

This lesson **introduces**; full IC playbook lives in [PD-07](../10-product-delivery/PD-07-incident-command.md).

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Always-on primary | Rotation + secondary |
| No runbooks | Write during calm ([OBS-06](OBS-06-alerting.md)) |
| Blame in channel | Psych safety ([SS-10](../11-soft-skills-leadership/SS-10-psych-safety.md)) |

---

## 5. Professional / CTO

On-call is a **product cost**. Compensate fairly; measure load; shrink pages before hiring more heroes. Reliability without sustainable humans is fake.

**ADR triggers:** paid on-call policy; vendor for paging.

---

## Exercises

1. **Dummy:** On-call vs IC in one sentence each.
2. **Working:** SEV table for three marketplace failures.
3. **CTO memo:** On-call expectations for a 3-eng team.

## Related

- [OBS-08 Chaos](OBS-08-chaos-lite.md) · [PD-07](../10-product-delivery/PD-07-incident-command.md) · [OBS-06](OBS-06-alerting.md)
