# CTO-08 — Risk, compliance & insurance of decisions

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Risk register · severity · compliance lite · ADR as insurance · accept/mitigate/transfer |
| Prereqs | [CTO-02](CTO-02-tech-strategy.md) · [SEC-01](../07-security/SEC-01-threat-modeling.md) · [SEC-04](../07-security/SEC-04-owasp-hono-next.md) · [PD-02](../10-product-delivery/PD-02-adrs.md) |
| Related Docs | [OBS-05 SLOs](../08-observability/OBS-05-slos-error-budgets.md) · [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md) · [DB-09 Backups](../04-data-stores/DB-09-backups-ha.md) · [CTO-09 Board](CTO-09-board-ceo.md) |

## Learning outcomes

- Maintain a **lightweight risk register** for tech: likelihood × impact × owner × treatment.
- Treat **ADRs, tests, SLOs, and backups** as insurance — proof you decided deliberately.
- Navigate **compliance** as scoped obligations (privacy, payments, access) — not checkbox theater.
- Choose **mitigate / transfer / accept** with explicit revisit dates — never silent hope.

---

## 1. Dummy

Risk management is **making uncertainty discussable** before it becomes an incident or a lawsuit narrative.

```mermaid
flowchart LR
  Identify[Identify] --> Treat[Mitigate / transfer / accept]
  Treat --> Insure[Controls + ADRs]
  Insure --> Review[Revisit]
```

**Why it exists:** boards don’t buy “we’ll be careful” — they buy owned risks and controls.

---

## 2. When to use / when not

| Formalize risk when | Keep informal when |
|---------------------|--------------------|
| Prod PII, payments, uptime promises | Toy spike on a laptop |
| External customers / investors | Pure internal hack week |
| Vendors holding critical data | Single free tool, no data |

**When not:** a 200-row risk spreadsheet nobody updates — prefer a living top-10.

---

## 3. Working

### Risk register row (minimum)

| Field | Example |
|-------|---------|
| Risk | Cross-tenant listing read (IDOR) |
| Impact | Trust loss, regulatory exposure |
| Likelihood | Med without tests |
| Treatment | Mitigate |
| Controls | Authz tests, optional RLS ([SEC-02](../07-security/SEC-02-authn-authz.md)) |
| Owner | API lead |
| Revisit | Next quarter / after incident |

### Marketplace top risks (starter set)

| Risk | Primary controls |
|------|------------------|
| Authz / IDOR | Object checks + CI matrix ([SEC-02](../07-security/SEC-02-authn-authz.md), [QA-02](../09-quality-testing/QA-02-unit-seams.md)) |
| Secrets leak | No git/images; scanning ([SEC-03](../07-security/SEC-03-secrets.md), [CI-08](../06-cicd/CI-08-supply-chain.md)) |
| Data loss | Backups + restore drill ([DB-09](../04-data-stores/DB-09-backups-ha.md)) |
| Bad deploy | Digests, rollback, CFR ([CI-06](../06-cicd/CI-06-release-strategies.md), [CI-09](../06-cicd/CI-09-dora-metrics.md)) |
| SLO burn | Error budget policy ([OBS-05](../08-observability/OBS-05-slos-error-budgets.md)) |
| Vendor concentration | Inventory + exit ([CTO-06](CTO-06-vendors-cloud.md)) |
| Key-person bus factor | Docs, pairing, ADRs ([SS-04](../11-soft-skills-leadership/SS-04-mentoring.md)) |

### Treatments

| Option | Meaning | Example |
|--------|---------|---------|
| **Mitigate** | Reduce likelihood/impact | Authz tests, WAF later |
| **Transfer** | Insurance / vendor contractual | Cyber policy; PSP PCI scope |
| **Accept** | Conscious residual risk | Single-region year-1 |
| **Avoid** | Don’t do the thing | Don’t store raw PANs |

Accepted risks need **CEO-visible** note when impact is material ([CTO-09](CTO-09-board-ceo.md)).

### Compliance lite (not legal advice)

| Area | Eng posture |
|------|-------------|
| Privacy / PII | Minimize; retention; access logs; DPA with vendors |
| Payments | Don’t build card vault; use PSP; webhook hygiene |
| Access | SSO, least privilege, offboarding |
| Evidence | ADRs, access reviews, restore drills, incident timelines |

Scope compliance to **what you actually owe** — don’t fake SOC2 theater on day one; do earn evidence trails.

### ADRs as insurance

```text
Decision recorded → reviewers named → alternatives → consequences
After incident: “we chose X knowingly on DATE” beats amnesia
```

Link risks to ADRs ([PD-02](../10-product-delivery/PD-02-adrs.md)).

### Worst vs best

```text
❌ “We’re fine” with no owner
✅ Top-10 risks, treatments, revisit dates
❌ Compliance binders nobody reads
✅ Controls that match real obligations + evidence
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Register rot | Quarterly review tied to portfolio |
| Only security risks | Include delivery, cost, people risks |
| Accept without authority | Material accept needs CEO/board |
| Transfer fantasy | Read contract; verify insurance scope |

### Incident link

Risks that burn become incidents ([PD-07](../10-product-delivery/PD-07-incident-command.md)) — update likelihood and controls after.

### Test seams

- Restore drill dated evidence.
- Authz suite as living mitigation proof.
- Tabletop: vendor outage / key leak.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Job | Make residual risk explicit and owned |
| Culture | Blameless learning ≠ risk denial ([SS-10](../11-soft-skills-leadership/SS-10-psych-safety.md)) |
| Board | Risk narrative: top risks, controls, asks |

**ADR triggers:** accepting single-region; processing new PII class; cyber insurance; compliance framework pursuit.

**Automate:** access reviews; backup verify; dependency CVE SLA; risk register in git/ops wiki.

**Board one-liner:** “Here’s what could hurt us, what we do about it, and what we’ve consciously accepted.”

---

## Exercises

1. **Dummy:** Mitigate vs accept — one marketplace example each.
2. **Working:** Write a register row for “no multi-region yet.”
3. **CTO memo:** Which three risks you’ll put on the next board slide — and why.

## Related

- [CTO-07 FinOps](CTO-07-finops.md) · [CTO-09 Board](CTO-09-board-ceo.md) · [SEC-04 OWASP](../07-security/SEC-04-owasp-hono-next.md)
- [PD-02 ADRs](../10-product-delivery/PD-02-adrs.md) · [PD-07 Incidents](../10-product-delivery/PD-07-incident-command.md)
