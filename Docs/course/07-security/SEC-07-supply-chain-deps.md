# SEC-07 — Dependency & supply-chain risk

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | Lockfile · pnpm · CI audit · CI-08 · least privilege installs |
| Prereqs | [SEC-04](SEC-04-owasp-hono-next.md) · [CI-08](../06-cicd/CI-08-supply-chain.md) · [SEC-03](SEC-03-secrets.md) |
| Related Docs | [CI-08 Supply chain](../06-cicd/CI-08-supply-chain.md) · [CI-03 Artifacts](../06-cicd/CI-03-build-artifacts.md) |

## Learning outcomes

- Treat **dependencies as production code** you didn’t write.
- Use lockfile + CI as the control plane; avoid “latest” in prod.
- Map risks: malicious package, typosquat, compromised maintainer, build script abuse.
- Know what this course owns vs what [CI-08](../06-cicd/CI-08-supply-chain.md) deepens.

---

## 1. Dummy

```mermaid
flowchart LR
  Dev[Developer] -->|pnpm add| Registry[npm registry]
  Registry --> Lock[pnpm-lock.yaml]
  Lock --> CI[CI install --frozen-lockfile]
  CI --> Image[Container image]
```

**Why it exists:** attackers ship malware through popular packages and transitive deps.

---

## 2. When to use / when not

| Prefer | Avoid |
|--------|--------|
| Frozen lockfile in CI | `pnpm update` unreviewed on main |
| Minimal dependency surface | Pulling a kitchen-sink util for one line |
| Pin + review major upgrades | Blind Dependabot merge without changelog |

---

## 3. Working — blueprint defaults

| Control | Practice |
|---------|----------|
| Lockfile | Commit `pnpm-lock.yaml`; CI frozen install |
| Audit | Periodic `pnpm audit` / OSV in CI ([CI-08](../06-cicd/CI-08-supply-chain.md)) |
| Scripts | Prefer ignore scripts where safe; review postinstall |
| Secrets | Never in packages; [SEC-03](SEC-03-secrets.md) |
| Images | Rebuild from known base; don’t trust random tags |

### Worst vs best

```text
❌ curl | bash installers in Dockerfiles
✅ Versioned base images + lockfile + reviewed PRs
```

---

## 4. Rich

| Risk | Mitigation |
|------|------------|
| Typosquat | Careful package names; org allowlists later |
| Compromised maintainer | Pin; delay majors; watch advisories |
| Provenance gaps | Prefer packages with clear ownership; SLSA later |

This lesson **points at** CI-08 for pipeline mechanics — don’t duplicate the full supply-chain playbook here.

---

## 5. Professional / CTO

Supply chain is **continuous risk**, not a one-time scan. Budget time for upgrade PRs; accept that zero CVEs forever is fantasy — prioritize reachable criticals. Board narrative: how we install and ship software.

**ADR triggers:** private registry; mandatory code signing; blocking audit policy.

---

## Exercises

1. **Dummy:** Why a lockfile reduces supply-chain surprise.
2. **Working:** List 3 CI checks that protect dependency installs here.
3. **CTO memo:** Accept vs patch a transitive CVE with no reachability.

## Related

- [SEC-06 XSS/CSRF](SEC-06-xss-csrf.md) · [SEC-08 Tenancy](SEC-08-multi-tenant-isolation.md) · [CI-08](../06-cicd/CI-08-supply-chain.md)
