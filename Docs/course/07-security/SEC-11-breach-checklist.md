# SEC-11 — Incident: suspected breach checklist

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | Detect · contain · evidence · notify · recover · learn |
| Prereqs | [SEC-10](SEC-10-security-reviews.md) · [PD-07](../10-product-delivery/PD-07-incident-command.md) · [SEC-03](SEC-03-secrets.md) |
| Related Docs | [OBS-02 Logging](../08-observability/OBS-02-structured-logging.md) · [CTO-08](../12-cto-executive/CTO-08-risk-compliance.md) |

## Learning outcomes

- Follow a **calm checklist** when breach is suspected — not improvise in Slack chaos.
- Separate **containment** from root-cause curiosity.
- Preserve evidence; rotate secrets; scope tenant impact.
- Hand off to legal/comms with facts, not speculation.

---

## 1. Dummy

```mermaid
flowchart TD
  Suspect[Suspect breach] --> Contain[Contain]
  Contain --> Evidence[Preserve evidence]
  Evidence --> Scope[Scope impact]
  Scope --> Notify[Notify per policy]
  Notify --> Recover[Recover + harden]
  Recover --> Learn[Postmortem]
```

**Why it exists:** minutes of panic can destroy logs and worsen exposure.

---

## 2. When to use / when not

| Use this checklist | Don’t declare breach when |
|--------------------|---------------------------|
| Creds in public repo | Single failed login |
| Unexpected admin access | Staging misconfig with no prod data |
| Exfil signals in logs | Theoretical CVE with no exploit path yet — track as vuln |

---

## 3. Working — first hour

| Step | Action |
|------|--------|
| 1 | Page incident commander ([PD-07](../10-product-delivery/PD-07-incident-command.md)) |
| 2 | Contain: revoke keys, disable route, block IP, take node offline |
| 3 | Snapshot logs/DB access rows — don’t wipe |
| 4 | Rotate secrets ([SEC-03](SEC-03-secrets.md)) touched by blast radius |
| 5 | Identify tenants/users possibly affected |
| 6 | Fact log: time, systems, what is *known* |

### Do not

```text
❌ Redeploy wiping containers before copy of logs
❌ Public tweets before counsel/comms
❌ Blame hunt during containment
```

---

## 4. Rich

| Concern | Practice |
|---------|----------|
| Ransomware / wipe | Isolate backups; don’t pay as architecture “fix” |
| Insider | Preserve HR/legal path; least privilege afterward |
| Vendor breach | Assume their notice; check your shared secrets |

---

## 5. Professional / CTO

Breach response is **rehearsed**. Tabletop once per year beats a perfect wiki never opened. Legal owns notification clocks; eng owns facts and containment. Link residual risk acceptance to [SEC-12](SEC-12-cto-risk-acceptance.md).

**ADR triggers:** mandatory IR retainer; changing notification policy.

---

## Exercises

1. **Dummy:** Order the first four steps after “API key in GitHub.”
2. **Working:** Draft a one-page fact log template.
3. **CTO memo:** Who you call in the first 30 minutes (roles).

## Related

- [SEC-12 Risk acceptance](SEC-12-cto-risk-acceptance.md) · [PD-07 IC](../10-product-delivery/PD-07-incident-command.md) · [SEC-10 Reviews](SEC-10-security-reviews.md)
