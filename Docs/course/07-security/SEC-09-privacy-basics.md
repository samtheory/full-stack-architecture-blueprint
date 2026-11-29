# SEC-09 — Privacy basics (PII, retention, access)

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | PII inventory · retention · access logs · deletion · marketplace data |
| Prereqs | [SEC-08](SEC-08-multi-tenant-isolation.md) · [SEC-02](SEC-02-authn-authz.md) · [SEC-03](SEC-03-secrets.md) |
| Related Docs | [CTO-08 Risk](../12-cto-executive/CTO-08-risk-compliance.md) · [OBS-02 Logging](../08-observability/OBS-02-structured-logging.md) |

## Learning outcomes

- Inventory **what personal data** the marketplace stores and why.
- Set **retention and deletion** defaults before legal asks.
- Keep PII out of logs and analytics dumps.
- Separate security (breach prevention) from privacy (lawful, minimal, deletable use).

---

## 1. Dummy

Privacy = **collect less, use for stated purpose, delete when done, don’t leak in logs.**

```mermaid
flowchart LR
  Collect[Collect PII] --> Purpose[Purpose limit]
  Purpose --> Store[Store + access control]
  Store --> Retain[Retention clock]
  Retain --> Delete[Delete / anonymize]
```

**Why it exists:** email, phone, addresses, payment metadata travel through Hono + DB + logs.

---

## 2. When to use / when not

| Do early | Defer / don’t overbuild |
|----------|-------------------------|
| PII field list + owners | Full GDPR program before first user |
| Log redaction rules | Exotic anonymization ML |
| Account deletion path sketch | Multi-region residency day-1 |

---

## 3. Working — marketplace sketch

| Data | Purpose | Retention idea |
|------|---------|----------------|
| Email / auth | Account | Until account delete + short backup window |
| Shipping address | Fulfillment | Order retention policy |
| Payment tokens | Charge | Prefer PSP vault — don’t store PAN |
| Support tickets | Help | Ticket policy; strip extras |

### Logging rule

```text
❌ log({ body: req })  // passwords, cards, tokens
✅ log({ route, userId, requestId })  // ids not secrets
```

### Worst vs best

```text
❌ Forever keep every email in analytics CSV
✅ Document purpose; delete path; redact logs
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| PII in error trackers | Scrubbers; sample carefully |
| Soft-delete forever | Hard-delete job + backup expiry |
| Vendor processors | DPA / check what they store ([CTO-06](../12-cto-executive/CTO-06-vendors-cloud.md)) |

---

## 5. Professional / CTO

Privacy is a **product + legal** partnership. Architect owns data map and technical controls; counsel owns jurisdiction wording. Year-1: inventory + deletion + log hygiene beats a privacy theater binder.

**ADR triggers:** storing new PII category; cross-border storage; processor change.

---

## Exercises

1. **Dummy:** List 5 PII fields in a marketplace.
2. **Working:** Draft retention for orders vs auth email.
3. **CTO memo:** What you refuse to log and why.

## Related

- [SEC-10 Reviews](SEC-10-security-reviews.md) · [SEC-08 Tenancy](SEC-08-multi-tenant-isolation.md) · [OBS-02](../08-observability/OBS-02-structured-logging.md)
