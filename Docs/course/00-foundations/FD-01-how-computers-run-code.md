# FD-01 — How computers run your code (process, memory, I/O)

| Field | Value |
|-------|--------|
| Category | 00-foundations |
| Status | `complete` |
| Stack | Process · memory · I/O · Node/Bun runtime · containers |
| Prereqs | None |
| Related Docs | [FD-04 Async](FD-04-async.md) · [PL-01 Containers](../05-platform-infra/PL-01-containers.md) · [BE-01 Bun](../02-backend-hono-bun/BE-01-bun-runtime.md) |

## Learning outcomes

- Sketch what a **process** is and where your JS/TS program lives.
- Separate **CPU work**, **memory**, and **I/O waits** — why APIs feel “slow.”
- Relate runtime (Node/Bun) → OS → (optional) container.
- Use this model when debugging latency and resource limits.

---

## 1. Dummy

Your Hono API is a **process**: code + memory + open connections, scheduled by the OS.

```mermaid
flowchart LR
  Code[JS/TS] --> Runtime[Bun/Node]
  Runtime --> Proc[OS process]
  Proc --> CPU[CPU]
  Proc --> Mem[RAM]
  Proc --> IO[Disk / network]
```

**Why it exists:** architecture mistakes often confuse “slow CPU” with “waiting on I/O.”

---

## 2. When to use / when not

| Think in processes when | Don’t over-rotate when |
|-------------------------|------------------------|
| Latency, OOM, file handles | Choosing React component API |
| Containers / K8s limits | Pure domain rule design |
| Blocking vs async I/O | Pixel CSS debates |

---

## 3. Working

### Three resources

| Resource | Marketplace example |
|----------|---------------------|
| CPU | JSON parse, Zod validate, crypto |
| Memory | Request buffers, connection pools, caches |
| I/O | Postgres query, S3 upload, PSP HTTP |

Most API time is **I/O wait** — hence async ([FD-04](FD-04-async.md)).

### Runtime sketch

```text
bun run apps/api  →  one process listening on a port
Compose/K8s      →  process(es) inside a container with CPU/RAM limits
```

### Worst vs best

```text
❌ “The server is slow” with no CPU vs I/O vs lock guess
✅ Measure where time went (DB? DNS? handler?)
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Unbounded memory growth | Cap body size; pool sizes; heap snapshots |
| Too many connections | Pool limits; don’t open DB per request forever |
| Sync CPU on hot path | Move heavy work to workers ([BE-08](../02-backend-hono-bun/BE-08-background-jobs.md)) |

---

## 5. Professional / CTO

Set **resource budgets** (RAM/CPU per service) before scale theater. Containers make limits explicit ([PL-01](../05-platform-infra/PL-01-containers.md)).

**ADR triggers:** changing runtime (Bun vs Node in prod).

---

## Exercises

1. **Dummy:** Name CPU vs I/O example in `POST /v1/orders`.
2. **Working:** Where does a slow listing search likely spend time?
3. **CTO memo:** Why RAM limits on API pods matter for marketplace uploads.

## Related

- [FD-04 Async](FD-04-async.md) · [FD-06 Debugging](FD-06-debugging.md) · [BE-01 Bun](../02-backend-hono-bun/BE-01-bun-runtime.md)
