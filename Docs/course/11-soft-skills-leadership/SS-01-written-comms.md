# SS-01 — Clear written communication (stakeholders)

| Field | Value |
|-------|--------|
| Category | 11-soft-skills-leadership |
| Status | `complete` |
| Stack | Audience · BLUF · status updates · eng→non-eng translation |
| Prereqs | [PD-01 Tech spec](../10-product-delivery/PD-01-tech-spec.md) · [PD-05 Estimation](../10-product-delivery/PD-05-estimation.md) helpful |
| Related Docs | [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md) · [PD-09 Stakeholder updates](../10-product-delivery/README.md) · [SS-05 Conflict](SS-05-conflict.md) |

## Learning outcomes

- Write for a **named audience** (eng, product, exec) without dumping the same wall of text on everyone.
- Lead with **BLUF** (bottom line up front): decision needed, risk, or status.
- Translate architecture into **impact, options, and asks** — not stack trivia.
- Keep status and incident notes **factual and timed**.

---

## 1. Dummy

Good writing moves a decision forward. Bad writing makes smart people re-read Slack at midnight.

```mermaid
flowchart LR
  Audience[Who reads?] --> BLUF[Bottom line]
  BLUF --> Context[Only needed context]
  Context --> Ask[Clear ask / next update]
```

**Why it exists:** architects who cannot write become bottlenecks or accidental politicians.

---

## 2. When to use / when not

| Invest in prose when | Keep it terse when |
|----------------------|--------------------|
| Cross-functional decision | Pairing chat / PR nit |
| Exec or customer-facing status | Internal debug thread with IC |
| RFC/spec that others must build from | Personal scratch notes |

**When not:** polishing email while the Sev1 rollback waits ([PD-07](../10-product-delivery/PD-07-incident-command.md)).

---

## 3. Working

### Audience matrix (marketplace)

| Reader | Cares about | Avoid |
|--------|-------------|-------|
| Engineer | Interfaces, risks, test plan | Vague “make it scalable” |
| Product | User impact, scope, date range | Unexplained jargon |
| Exec / founder | Options, cost, risk, ask | 40-line stack dump |
| Support | User-visible symptom + workaround | Internal blame |

### BLUF templates

**Status**

```text
Status: On track for listing-pause slice (demo Fri).
Risk: authz tests still open — may slip polish to Mon.
Ask: none / need product call on 404 vs 403 copy.
Next update: Wed EOD.
```

**Decision ask**

```text
Need decision by Thu: PaaS vs small K8s for year-1 prod.
Recommend PaaS (faster, fewer ops). K8s if we hire platform.
Detail: [link ADR/RFC draft]
```

### Eng → non-eng translation

| Eng phrase | Stakeholder phrase |
|------------|-------------------|
| Expand/contract migration | Ship without downtime; old app keeps working |
| Error budget burned | We must fix reliability before new features |
| CFR spiked after deploy | Last release caused user-facing failures |
| Contract break in Zod | Mobile/web may reject API responses |

### Channels

| Channel | Fit |
|---------|-----|
| Spec / ADR / RFC in git | Durable decisions ([PD-01](../10-product-delivery/PD-01-tech-spec.md)–[PD-03](../10-product-delivery/PD-03-rfcs.md)) |
| Short status doc / ticket | Weekly progress |
| Chat | Coordination — promote decisions out of chat |

### Worst vs best

```text
❌ “Working on stuff; it’s complicated”
✅ Impact + status + risk + ask + next update time
❌ Same 2k-word update to eng and board
✅ Layered: BLUF for exec; appendix for eng
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Buried ask in paragraph 7 | Ask in line 1–3 |
| Optimism without range | Use estimation language ([PD-05](../10-product-delivery/PD-05-estimation.md)) |
| Silence during risk | Early written bad news |
| Tone as attack | Facts + options; conflict skills ([SS-05](SS-05-conflict.md)) |

### Test seam

Before send: “Can the reader decide or act without a meeting?” If no, rewrite.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Default | Write to decide; meet to unblock |
| Culture | Praise clear short updates |
| Exec | Options A/B + recommendation + cost of delay |

**ADR triggers:** rare — maybe “status cadence” as a team norm.

**Automate:** incident/status templates; not AI-generated fog without ownership.

**Narrative:** “We make progress legible — so the company can choose.”

---

## Exercises

1. **Dummy:** What does BLUF stand for / mean in practice?
2. **Working:** Rewrite a jargon status into founder-ready BLUF for “RLS rollout delayed.”
3. **CTO memo:** Weekly written cadence for a 5-person eng team — five lines.

## Related

- [SS-03 Feedback](SS-03-feedback.md) · [SS-04 Mentoring](SS-04-mentoring.md) · [SS-05 Conflict](SS-05-conflict.md)
- [PD-01 Tech spec](../10-product-delivery/PD-01-tech-spec.md) · [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md)
