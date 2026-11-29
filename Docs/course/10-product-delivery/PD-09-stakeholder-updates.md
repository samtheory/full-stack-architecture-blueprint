# PD-09 — Stakeholder updates (eng → non-eng)

| Field | Value |
|-------|--------|
| Category | 10-product-delivery |
| Status | `complete` |
| Stack | Status narrative · risks · asks · non-jargon |
| Prereqs | [PD-06](PD-06-roadmaps-commitments.md) · [PD-08](PD-08-postmortems.md) · [SS-01](../11-soft-skills-leadership/SS-01-written-comms.md) |
| Related Docs | [CTO-09 Board](../12-cto-executive/CTO-09-board-ceo.md) · [PD-10 Portfolio](PD-10-cto-portfolio.md) |

## Learning outcomes

- Write updates **non-engineers can act on**.
- Lead with outcome, then risk, then ask.
- Translate tech into user/business impact.
- Keep a steady cadence — no silence then surprise.

---

## 1. Dummy

```text
Done → Doing → Risks → Ask
```

```mermaid
flowchart LR
  Eng[Engineering reality] --> Translate[Business language]
  Translate --> Stakeholder[PM / CEO / customer]
```

**Why it exists:** stakeholders fund and prioritize from your words.

---

## 2. When to use / when not

| Send update | Don’t |
|-------------|-------|
| Weekly delivery · incident · slip risk | Dump raw Jira into email |
| Launch readiness | Hide bad news until Friday |

---

## 3. Working — template

```markdown
## Outcome this period
## Commitments status (on track / at risk / slipped)
## Risks & mitigations
## Ask (decision / unblock / funding)
## Next period focus
```

### Translation examples

| Eng | Stakeholder |
|-----|-------------|
| p95 /v1/checkout 800ms | Buyers wait almost a second at pay |
| Error budget empty | Pausing risky features to stabilize |
| RLS ADR pending | Stronger isolation before enterprise tenants |

### Worst vs best

```text
❌ “Refactored hexagonal ports”
✅ “Sellers can create listings end-to-end; pay sandbox next”
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Jargon wall | One glossary line or drop it |
| No ask | Explicit decision needed |
| Over-promise | Ranges ([PD-05](PD-05-estimation.md)) |

---

## 5. Professional / CTO

Updates are **trust deposits**. Same facts, audience-shaped depth ([CTO-09](../12-cto-executive/CTO-09-board-ceo.md)). Never surprise the CEO.

**ADR triggers:** status cadence / template as org standard.

---

## Exercises

1. **Dummy:** Rewrite a jargon status in plain language.
2. **Working:** Weekly update for marketplace slice week.
3. **CTO memo:** Escalation rules for “at risk” commitments.

## Related

- [PD-10 Portfolio](PD-10-cto-portfolio.md) · [SS-01 Comms](../11-soft-skills-leadership/SS-01-written-comms.md)
