# SEC-03 — Secrets management

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | Env vars · secret managers · CI OIDC · redaction · rotation |
| Prereqs | [SEC-01](SEC-01-threat-modeling.md) · [PL-07](../05-platform-infra/PL-07-ingress-config-secrets.md) · [CI-04](../06-cicd/CI-04-environments-secrets.md) |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [CI-08 Supply chain](../06-cicd/CI-08-supply-chain.md) · [PL-10 GitOps](../05-platform-infra/PL-10-gitops.md) |

## Learning outcomes

- Classify **secret vs config** and keep secrets out of git, images, and client bundles.
- Inject secrets at **runtime / deploy** (Compose, PaaS, K8s, CI Environments).
- Prefer **OIDC short-lived creds** over long-lived cloud keys in GitHub Actions.
- Plan **rotation, least privilege, and log redaction** before the first prod leak drill.

---

## 1. Dummy

A secret is anything that **grants power** if stolen: DB URLs with passwords, API keys, signing keys, session secrets.

```mermaid
flowchart LR
  Store[Secret store / CI env] --> Runtime[API process]
  Runtime --> DB[(Postgres)]
  Git[Git repo] -.->|must not contain| Store
  Image[Container image] -.->|must not bake| Store
```

**Why it exists:** one committed `.env` or logged `Authorization` header can outrank every other control.

---

## 2. When to use / when not

| Approach | Prefer when | Avoid when |
|----------|-------------|------------|
| `.env` local + gitignore | Laptop / Compose ([PL-03](../05-platform-infra/PL-03-compose-local.md)) | As the prod source of truth |
| Platform env / K8s Secret from external store | Staging/prod | Hand-editing prod on the server as the only process |
| GitHub Environment secrets + OIDC | CI deploy ([CI-04](../06-cicd/CI-04-environments-secrets.md)) | `pull_request_target` + fork with secrets |
| Vendor secret manager (ASM/GSM/Vault) | Multiple services, rotation, audit | Solo MVP with two env vars — start simpler, ADR later |

**When not:** encrypting secrets *in* the repo “for convenience” with a key that also lives in the repo.

---

## 3. Working

### Secret vs config

| Secret | Config (usually OK in env, still not in client) |
|--------|--------------------------------------------------|
| `DATABASE_URL` password part | `NODE_ENV`, `PORT` |
| `SESSION_SECRET` / JWT signing key | `LOG_LEVEL` |
| Payment provider private key | Public Stripe *publishable* key (`NEXT_PUBLIC_` only if truly public) |
| OAuth client secret | OAuth client id (often public) |

Rule: if it must stay server-only, **no** `NEXT_PUBLIC_` / `VITE_` prefix.

### Injection points (blueprint)

| Layer | Practice |
|-------|----------|
| Local | `.env` / Compose `env_file` — never commit; document keys in `.env.example` **without values** |
| Image build | Build args only for non-secrets; runtime env for secrets ([CI-03](../06-cicd/CI-03-build-artifacts.md)) |
| K8s | Secret objects fed from external store; not plain ConfigMaps for passwords ([PL-07](../05-platform-infra/PL-07-ingress-config-secrets.md)) |
| GitOps | Reference secret *names*; sealed/SOPS/external-secrets — don’t push raw prod values to git ([PL-10](../05-platform-infra/PL-10-gitops.md)) |
| CI | Environment-scoped secrets; OIDC to cloud — minimize PATs |

### OIDC over static keys

```text
GitHub Actions → OIDC token → cloud role (short-lived)
vs
Long-lived AWS_ACCESS_KEY_ID in repo secrets (broader blast radius)
```

### Redaction & logging

```text
Never log: Authorization, Cookie, raw DATABASE_URL, request bodies with cards/PII
Do log: requestId, route, status, user id (if needed), error code
```

Align with [security-observability](../../tech-space/security-observability.md) and Phase 7.2 logging lessons.

### Rotation basics

| Secret | Rotation cue |
|--------|--------------|
| Session signing key | Dual-key accept window → cut old |
| DB password | App reconnect / pool bounce runbook |
| CI cloud role | Prefer OIDC — no standing key to rotate |
| Third-party API keys | Calendar + owner; revoke on people exit |

### Worst vs best

```text
❌ Secrets in turbo cache artifacts or Docker layers
✅ Runtime inject; .dockerignore excludes .env
❌ One prod secret shared with staging + every engineer laptop
✅ Per-env secrets; least privilege; break-glass process
❌ “We’ll rotate after a breach”
✅ Owner + calendar for high-value keys
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Secret in git history | Rotate immediately; purge is secondary to rotate |
| Preview env with prod credentials | Separate preview secrets ([CI-05](../06-cicd/CI-05-preview-envs.md)) |
| Debug endpoint dumps env | Strip in prod builds; network policies |
| SBOM/signing keys treated casually | Protect like prod deploy keys ([CI-08](../06-cicd/CI-08-supply-chain.md)) |

### Test seams

- CI grep/fail on `NEXT_PUBLIC_.*(SECRET|PASSWORD|PRIVATE)`.
- Startup fail-closed if `SESSION_SECRET` missing in prod.
- Chaos: revoke a key in staging and confirm app fails loudly, not silently open.

### Cost sketch

| Choice | Cost driver |
|--------|-------------|
| Platform env vars | Low — enough for year-1 PaaS |
| Managed secret manager | Audit/rotation features; integration time |
| Breach from leaked key | Incident + customer trust — dominate the spreadsheet |

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Baseline | No secrets in git/images/client; `.env.example` only |
| Year-1 prod | Platform secrets + CI Environments + OIDC where possible |
| Growth | Central manager + rotation owners + access reviews |

**ADR triggers:** adopting Vault/ASM · requiring sealed-secrets in GitOps · forbidding long-lived cloud keys in CI.

**Automate:** secret scanning (gitleaks/GitHub); dependency + action pins ([CI-08](../06-cicd/CI-08-supply-chain.md)); access review quarterly.

**Executive one-liner:** “Secrets are runtime privileges — we never bake them into code or images.”

---

## Exercises

1. **Dummy:** Name three places secrets must never live.
2. **Working:** List secret vs config for marketplace API + Next BFF login.
3. **CTO memo:** OIDC vs static deploy keys for year-1 — recommendation in five lines.

## Related

- [SEC-02 Authn/authz](SEC-02-authn-authz.md) · [SEC-04 OWASP](SEC-04-owasp-hono-next.md) · [CI-04 Environments](../06-cicd/CI-04-environments-secrets.md)
- [PL-07 Ingress/secrets](../05-platform-infra/PL-07-ingress-config-secrets.md) · [CI-08 Supply chain](../06-cicd/CI-08-supply-chain.md)
