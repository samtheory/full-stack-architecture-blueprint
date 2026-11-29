# SS-08 — Cross-team collaboration (culture in practice)

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Interfaces · RACI lite · contracts · handoffs · shared goals |
| Prereqs | [SS-01](SS-01-written-comms.md) · [SS-05](SS-05-conflict.md) · [PD-03](../10-product-delivery/PD-03-rfcs.md) · [QA-04](../09-quality-testing/QA-04-contract-tests.md) |
| Related Docs | [SS-09 Interviewing](SS-09-interviewing.md) · [SS-10 Psych safety](SS-10-psych-safety.md) · [FE-10 BFF](../03-frontend-react-next/FE-10-auth-ux-bff.md) |

## Learning outcomes

- Collaborate across eng/product/design/ops using **clear interfaces** — not heroics.
- Prefer **contracts and RFCs** over chat archaeology when teams meet at a boundary.
- Run handoffs (API, incidents, launches) with **owners and acceptance**.
- Spot org smells (throw-over-wall, meeting soup) and fix with process light enough to stick.

---

## 1. Dummy

Cross-team work fails at the **seams** — the same place software fails.

```mermaid
flowchart LR
  Product --> Eng
  Web[Web team] -->|packages/contracts| API[API team]
  API --> Data[Data / ops]
  Eng --> Support
```

**Why it exists:** modular monoliths still have human modules; culture shows up at the handoff.

---

## 2. When to use / when not

| Formalize collaboration when | Keep informal when |
|------------------------------|--------------------|
| API/contract changes across apps | Two people pairing same afternoon |
| Launch touching payments/support | Purely internal refactor |
| Shared on-call or platform dependency | No external consumer yet |

**When not:** a steering committee for every PR — use [PD-03](../10-product-delivery/PD-03-rfcs.md) thresholds.

---

## 3. Working

### Interface checklist (eng ↔ eng)

| Seam | Artifact |
|------|----------|
| Web ↔ API | Zod in `packages/contracts` + contract tests ([QA-04](../09-quality-testing/QA-04-contract-tests.md)) |
| API ↔ DB | Ports/adapters + migration plan ([DB-05](../04-data-stores/DB-05-migrations.md)) |
| App ↔ Platform | Digest promote, env secrets ([CI-04](../06-cicd/CI-04-environments-secrets.md)) |
| Feature ↔ Support | Runbook + user-visible error codes |

### RACI lite (enough for a marketplace squad)

| Decision | R | A | C | I |
|----------|---|---|---|---|
| `/v1` shape | API eng | Tech lead | Web, mobile | Support |
| Listing UX copy | Product | Product | Design, eng | — |
| Sev1 declare | On-call | Eng manager/IC | — | Founders |

R = does work · A = accountable · C = consulted · I = informed. One **A** per row.

### Handoff template

```text
From → To: API → Web
Change: listing pause field on GET /v1/listings/:id
Contract: PR link + fixture
Flag: default off until Web ready
Acceptance: Web e2e or contract consumer test green
Rollback: flag off / prior digest
```

### Meeting diet

| Keep | Cut |
|------|-----|
| RFC review with decision | Status meetings that could be BLUF docs ([SS-01](SS-01-written-comms.md)) |
| Launch desk for risky cutover | Sync to “align” with no ask |
| Incident bridge | Multi-team debate without DRI |

### Culture notes at the boundary

| Smell | Fix |
|-------|-----|
| “Thrown over the wall” | Joint acceptance; shared scoreboard (SLO/errors) |
| Blame the other team | Shared postmortem; interface owner |
| Undocumented tribal knowledge | ADR + onboarding ([SS-10](SS-10-psych-safety.md)) |
| Nice in public, knife in private | Norms + leadership modeling |

### Worst vs best

```text
❌ Chat-only API changes; mobile breaks Friday
✅ Contract PR + consumer notify + flag
❌ 8 people “aligning” with no decision owner
✅ RACI row + deadline
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Matrixed teams, zero A | Name accountable human |
| Platform team as ticket sink | Clear intake + SLOs for platform |
| Product changes scope mid-handoff | Spec amend; re-estimate ([PD-05](../10-product-delivery/PD-05-estimation.md)) |

### Test seams for collaboration

- Contract CI fails the producer when consumer fixtures break.
- Launch checklist in the spec — not a surprise Slack thread.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Org | Optimize team interfaces like APIs ([Phase 9 org design](../12-cto-executive/README.md)) |
| Incentives | Shared outcomes > local utilization theater |
| Hiring | Probe cross-team stories ([SS-09](SS-09-interviewing.md)) |

**ADR triggers:** formal platform team; mandatory BFF; support eng escalation path.

**Automate:** CODEOWNERS on contracts; launch checklist template.

**Narrative:** “We collaborate at contracts and decisions — not at blame.”

---

## Exercises

1. **Dummy:** Why are software seams and team seams related?
2. **Working:** Fill a handoff template for “add listing image URL to API + Next.”
3. **CTO memo:** One RACI change you’d make if web and API keep missing launches.

## Related

- [SS-01 Written comms](SS-01-written-comms.md) · [SS-09 Interviewing](SS-09-interviewing.md) · [SS-10 Psych safety](SS-10-psych-safety.md)
- [QA-04 Contracts](../09-quality-testing/QA-04-contract-tests.md) · [PD-03 RFCs](../10-product-delivery/PD-03-rfcs.md)

---

## Wave 8.3 / Phase 8 exit

After SS-08, SS-09, and SS-10 you can: collaborate across team seams with contracts and clear owners, run a structured hiring loop with evidence-based debriefs, and build engineering culture that pairs psychological safety with a high quality bar.

**Phase 8 complete** (8.1 delivery · 8.2 soft skills · 8.3 hiring/culture).

**Next course phase:** [Phase 9 — CTO executive](../PLAN.md#phase-9--cto-executive) (`implement Phase 9 wave 9.1`).
