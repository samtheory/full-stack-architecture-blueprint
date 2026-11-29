# PD-08 — Postmortems (blameless)

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Timeline · contributing factors · actions · blameless culture |
| Prereqs | [PD-07](PD-07-incident-command.md) · [OBS-07](../08-observability/OBS-07-on-call-incident.md) · [SS-10](../11-soft-skills-leadership/SS-10-psych-safety.md) |
| Related Docs | [SEC-11 Breach](../07-security/SEC-11-breach-checklist.md) · [PD-09 Updates](PD-09-stakeholder-updates.md) |

## Learning outcomes

- Write a **blameless** postmortem focused on systems, not villains.
- Capture timeline, impact, factors, and owned actions with dates.
- Separate immediate fixes from structural improvements.
- Feed learnings into ADRs, tests, and alerts.

---

## 1. Dummy

```mermaid
flowchart LR
  Incident[Incident closed] --> PM[Postmortem]
  PM --> Actions[Owned actions]
  Actions --> Safer[Safer system]
```

**Why it exists:** without learning, the same outage returns.

---

## 2. When to use / when not

| Write postmortem | Skip / light note |
|------------------|-------------------|
| SEV1/SEV2 user impact | Tiny staging hiccup |
| Near-miss that almost hurt money path | Pure noise alert |

---

## 3. Working — template

```markdown
## Summary
## Impact (users, $ , duration)
## Timeline (UTC)
## What went well
## What went poorly
## Contributing factors (systems)
## Actions (owner, due) — prevent / detect / mitigate
```

### Blameless language

```text
❌ “Alice forgot to run migration”
✅ “Migration step lacked checklist + CI gate”
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Actions without owners | Assign + track |
| Blame in chat | Facilitation ([SS-07](../11-soft-skills-leadership/README.md)) |
| Never read again | Link from runbooks / ADR |

---

## 5. Professional / CTO

Postmortems are a **learning system**. Measure action completion rate, not document count. Psych safety is a prerequisite ([SS-10](../11-soft-skills-leadership/SS-10-psych-safety.md)).

**ADR triggers:** mandatory postmortem policy; public status retrospectives.

---

## Exercises

1. **Dummy:** Convert a blame sentence to systems language.
2. **Working:** Fill template for “bad deploy missed migration.”
3. **CTO memo:** How you protect blameless culture under board pressure.

## Related

- [PD-09 Stakeholder updates](PD-09-stakeholder-updates.md) · [PD-07 IC](PD-07-incident-command.md)
