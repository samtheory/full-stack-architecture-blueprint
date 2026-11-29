# CI-08 — Supply chain security

| Field | Value |
|-------|--------|
| Category | 06-cicd |
| Status | `complete` |
| Stack | Lockfiles · audit · SBOM · image signing · least privilege CI |
| Prereqs | [CI-03](CI-03-build-artifacts.md) · [CI-07](CI-07-monorepo-turborepo.md) · [CI-04](CI-04-environments-secrets.md) |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [`../05-platform-infra/PL-02-dockerfile.md`](../05-platform-infra/PL-02-dockerfile.md) · [`../07-security/README.md`](../07-security/README.md) |

## Learning outcomes

- Treat dependencies and images as **untrusted until verified**.
- Pin installs with **lockfiles** and fail CI on drift.
- Add **audit / SBOM / signing** at architect depth for this monorepo.
- Harden GitHub Actions: **least privilege**, pinned actions, no secret exfil via PRs.

---

## 1. Dummy

Your app is only as safe as **what you installed** and **who can push what you run**.

```mermaid
flowchart LR
  Lock[pnpm-lock.yaml] --> Install[frozen install]
  Install --> Audit[audit / advisory gate]
  Build[Image build] --> SBOM[SBOM]
  Build --> Sign[Sign digest]
  Sign --> Reg[Registry]
  Reg --> Deploy[Only signed digests]
```

**Why it exists:** marketplace breaches often start as compromised deps, poisoned Actions, or `:latest` surprises — not novel crypto attacks.

---

## 2. When to use / when not

| Control | Require when | Defer when |
|---------|--------------|------------|
| Frozen lockfile | Always in CI | Never “defer” |
| `pnpm audit` / advisory CI | Before prod deploys | Blocking every low noise on day one — triage policy |
| SBOM + image sign | Regulated / public prod | Solo local Compose learning |
| Action SHA pins | Prod workflows | Personal fork experiments |

---

## 3. Working

### Lockfiles (non-negotiable)

```bash
pnpm install --frozen-lockfile
```

| Do | Don’t |
|----|-------|
| Commit `pnpm-lock.yaml` | Delete lock “to fix CI” |
| Renovate/Dependabot PRs | Blind `latest` ranges in app deps |
| Review lockfile diffs on weird PRs | Merge huge unexplained lock churn |

`packageManager` field in root `package.json` pins pnpm via Corepack — keep CI aligned.

### Dependency audit

```yaml
- run: pnpm audit --audit-level=high
# or org policy tool (Socket, Snyk, …) — ADR the vendor
```

| Policy | Example |
|--------|---------|
| Fail on critical/high in prod path | Allowed with ticket exception |
| Weekly full report | Noise managed outside PR critical path |

### SBOM (Software Bill of Materials)

```text
CI builds image → generate SBOM (e.g. syft) → attach to release / registry
Incident: “are we affected by CVE-…?” → query SBOM
```

Pair with [CI-03](CI-03-build-artifacts.md) artifacts — SBOM without immutable digests is weak.

### Image signing & verify

```text
Build digest → cosign sign → deploy policy: verify signature before roll
```

GitOps/admission controller or PaaS policy — only run what CI signed.

### Dockerfile / base images

| Practice | Why |
|----------|-----|
| Pin base digests for prod | Tag move attacks |
| Multi-stage non-root ([PL-02](../05-platform-infra/PL-02-dockerfile.md)) | Smaller + safer runtime |
| `.dockerignore` secrets | Don’t bake `.env` |

### Harden Actions

```yaml
permissions:
  contents: read   # default deny elevation
# grant write only on jobs that push packages

# Prefer:
# uses: actions/checkout@<commit-sha>  # or Dependabot for action bumps
```

| Risk | Mitigation |
|------|------------|
| `pull_request_target` + checkout PR code | Avoid or isolate; never with secrets |
| `curl \| bash` installers | Pin versions; checksum |
| Broad `GITHUB_TOKEN` write | Job-level `permissions` |
| Untrusted fork workflows | No env secrets on fork PRs ([CI-05](CI-05-preview-envs.md)) |

### OIDC over long-lived keys

Prefer cloud login via GitHub OIDC ([CI-04](CI-04-environments-secrets.md)) — stolen PAT in logs should not equal forever cloud admin.

### Worst vs best

```text
❌ npm install without lock on CI
✅ frozen lockfile + committed lock
❌ Deploy unsigned :latest
✅ Verify signed digest
❌ permissions: write-all on every job
✅ least privilege per job
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Audit noise blocks all merges | Severity thresholds + allowlist with expiry |
| SBOM generated but never stored | Attach to release; retain with image |
| Signed image, mutable tag | Policy on digest |
| Compromised maintainer account | 2FA org requirement; CODEOWNERS on workflows |

### Relationship to security course

This lesson is **pipeline supply chain**. App OWASP/authz depth lives in [SEC-04](../07-security/SEC-04-owasp-hono-next.md) / [SEC-02](../07-security/SEC-02-authn-authz.md) — both required for a complete story.

### Test seams

- Tamper lockfile without update → CI fails frozen install.
- Workflow with `permissions: write-all` → policy check fails (when adopted).
- Unsigned image rejected in staging policy dry-run.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Baseline | Lockfile + least-privilege CI + no secrets in images |
| Year-1 prod | Add audit gate + SBOM retention |
| Regulated | Signing + verify-on-deploy + provenance |
| Cost | Tooling licenses vs one incident — usually cheap insurance |

**ADR triggers:** audit vendor · cosign/Sigstore · forbidding `pull_request_target` · action pin policy.

**Automate:** Dependabot for actions+deps; secret scanning; fail deploy on unsigned digest.

**Narrative:** “We know what we run, who built it, and that it wasn’t swapped in transit.”

---

## Exercises

1. **Dummy:** Why is a committed lockfile a security control, not just a DX convenience?
2. **Working:** List three Actions hardening steps for the verify + image-push workflows.
3. **CTO memo:** Block merges on all `pnpm audit` highs vs weekly triage — pick a policy.

## Related

- [CI-07 Monorepo Turbo](CI-07-monorepo-turborepo.md) · [CI-09 DORA](CI-09-dora-metrics.md) · [CI-03 Artifacts](CI-03-build-artifacts.md)
- [security-observability](../../tech-space/security-observability.md) · [PL-02 Dockerfile](../05-platform-infra/PL-02-dockerfile.md)
