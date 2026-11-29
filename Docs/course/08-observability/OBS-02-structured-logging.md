# OBS-02 — Structured logging in Hono

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | Hono middleware · pino (or JSON stdout) · requestId · levels · redaction |
| Prereqs | [OBS-01](OBS-01-logs-metrics-traces.md) · [BE-13](../02-backend-hono-bun/BE-13-observability.md) · [BE-05](../02-backend-hono-bun/BE-05-error-model.md) |
| Related Docs | [`../../tech-space/security-observability.md`](../../tech-space/security-observability.md) · [SEC-03 Secrets](../07-security/SEC-03-secrets.md) · [`../../walkthrough/README.md`](../../walkthrough/README.md) |

## Learning outcomes

- Emit **one JSON object per event** with stable field names — not concatenated strings.
- Propagate **`requestId`** from middleware through handlers, adapters, and error JSON.
- Choose **levels** (debug/info/warn/error) and sampling so cost stays sane.
- Redact secrets and PII; keep logs useful for MTTR without becoming a breach source.

---

## 1. Dummy

A log line should be a **record a machine can query**, not a novel for humans to skim.

```mermaid
flowchart LR
  MW[requestId middleware] --> Handler
  Handler --> Logger["logger.info({ requestId, route, status, ms })"]
  Logger --> Stdout[Container stdout]
  Stdout --> Collector[Collector / Loki / CloudWatch]
```

**Why it exists:** `grep "failed around noon"` does not scale; `{ status:500, route }` does.

---

## 2. When to use / when not

| Structured JSON when | Plain / verbose when |
|----------------------|----------------------|
| Any service in Compose/K8s/PaaS | Local one-off script you’ll delete |
| Need correlation across instances | Toy example outside the monorepo |
| On-call must filter by route/user | Debugging a single unit test (assert, don’t log-spam) |

**When not:** logging every React keystroke; logging full request bodies by default.

---

## 3. Working

### Minimum field set (API)

| Field | Why |
|-------|-----|
| `time` / timestamp | Order events |
| `level` | Filter noise |
| `requestId` | Join all lines for one call |
| `method` + `path` or `route` | Golden signal grouping |
| `status` | Error rate |
| `ms` | Latency |
| `code` (on errors) | Stable app error ([BE-05](../02-backend-hono-bun/BE-05-error-model.md)) |

Optional: `userId` (if policy allows), `traceId`, `service:"api"`.

### Composition-root logger

```ts
// deps.logger — inject; domain does not import pino
type Logger = {
  info: (obj: Record<string, unknown>, msg?: string) => void;
  warn: (obj: Record<string, unknown>, msg?: string) => void;
  error: (obj: Record<string, unknown>, msg?: string) => void;
};
```

Edge middleware sketch lives in [BE-13](../02-backend-hono-bun/BE-13-observability.md) — reuse it; don’t fork formats per package.

### Levels

| Level | Use |
|-------|-----|
| `debug` | Dev / sampled verbose |
| `info` | Request summary (or sampled 2xx) |
| `warn` | Recoverable: retries, deprecations |
| `error` | Failed request / unhandled — always keep |

### Redaction denylist

```text
Authorization, Cookie, Set-Cookie, password, token,
raw DATABASE_URL, card numbers, session secrets
```

Prefer allowlisted fields over “log the whole context object.”

### Next / BFF

| Surface | Practice |
|---------|----------|
| Next Route Handlers | Same JSON shape + forward `x-request-id` to Hono |
| RSC | Server logs only; never `console.log` secrets into the browser stream |
| Browser | Product analytics ≠ security/audit logs |

### Worst vs best

```ts
// ❌ console.log("user " + user + " err " + e)
// ❌ logger.info(req)  // headers + body
// ✅ logger.error({ requestId, code, route, ms }, "create_order_failed")
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Cardinality explosion (`path` with ids) | Log route templates: `/v1/listings/:id` |
| Multi-line stack only | `err.message` + `err.stack` as fields; still keep `code` |
| Clock skew across nodes | Rely on collector ingest time + monotonic `ms` |
| Silent `catch` | Re-log with requestId or rethrow to central `onError` |

### Test seams

- Contract: error JSON includes `requestId`.
- Unit: redaction strips `Authorization`.
- Smoke: one request produces a parseable JSON line on stdout.

### Cost

Sample successful GETs; always retain 4xx/5xx and slow requests (e.g. >1s).

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Format | JSON stdout — container default |
| Retention | Hot short; cold archive by compliance need |
| Ownership | API team owns field schema; platform owns shipping |

**ADR triggers:** log vendor · PII fields allowed · mandatory sampling rates.

**Automate:** CI grep for `console.log` in `apps/api` (policy); schema lint for required fields optional later.

**Narrative:** “Every failure has an id the user can give support — and we can find it.”

---

## Exercises

1. **Dummy:** List five required fields on a request log.
2. **Working:** Rewrite a stringy `console.log` into a structured `error` call for failed checkout.
3. **CTO memo:** Log all 2xx at info vs sample 10% — pick for year-1 marketplace.

## Related

- [OBS-01 Triad](OBS-01-logs-metrics-traces.md) · [OBS-03 Metrics](OBS-03-red-use-metrics.md) · [OBS-04 Tracing](OBS-04-distributed-tracing.md)
- [BE-13 Hooks](../02-backend-hono-bun/BE-13-observability.md) · [SEC-03 Secrets](../07-security/SEC-03-secrets.md)
