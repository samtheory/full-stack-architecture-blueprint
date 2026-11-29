# DB-09 — Backups, PITR & HA

| Field | Value |
|-------|--------|
| Category | 04-data-stores |
| Status | `complete` |
| Stack | Postgres-first ops · snapshots · WAL/PITR · replicas · RPO/RTO |
| Prereqs | [DB-02](DB-02-postgres-essentials.md) · [DB-05](DB-05-migrations.md) · [DB-07](DB-07-transactions-isolation.md) · [SA-10](../01-system-architecture/SA-10-capacity.md) |
| Related Docs | [`../../tech-space/database-abstraction.md`](../../tech-space/database-abstraction.md) · [`../08-observability/README.md`](../08-observability/README.md) · [`../05-platform-infra/README.md`](../05-platform-infra/README.md) |

## Learning outcomes

- Separate **backup** (recover data) from **HA** (stay up) — both required for marketplace prod.
- Define **RPO/RTO** before buying tools.
- Explain **PITR** (point-in-time recovery) at architect depth for Postgres.
- Know when **read replicas** help capacity vs when they add lag risk ([SA-10](../01-system-architecture/SA-10-capacity.md)).

---

## 1. Dummy

If the disk dies and you never tested restore, you do not have backups — you have hope.

```mermaid
flowchart LR
  Primary[(Primary DB)] --> WAL[WAL / binlog continuous]
  Primary --> Snap[Scheduled snapshots]
  WAL --> Archive[Object storage]
  Snap --> Archive
  Archive --> Restore[Restore drill]
  Primary --> Replica[(Read replica)]
```

**Why it exists:** listings/orders are the company; architecture without restore drills is incomplete.

---

## 2. When to use / when not

| Invest when | Defer when |
|-------------|------------|
| Any shared/prod data users care about | Throwaway memory/libSQL kata DBs |
| Multi-instance API / real users | Solo laptop demo with seed-only data |
| Compliance / contractual uptime | Premature multi-region before single-region restore works |

### RPO / RTO (must decide)

| Term | Meaning | Example target |
|------|---------|----------------|
| **RPO** | How much data you can lose | ≤ 5 minutes |
| **RTO** | How long until service is back | ≤ 1 hour |

HA (replicas/failover) shrinks RTO for *instance* failure; backups/PITR shrink RPO for *corruption/delete*.

---

## 3. Working

### Backup types (Postgres-shaped)

| Kind | What | Good for |
|------|------|----------|
| **Logical dump** (`pg_dump`) | Portable SQL/archive | Migrations between versions; small DBs |
| **Physical snapshot** | Volume/image of data dir | Fast restore of large DBs |
| **WAL archiving + base backup** | Continuous change stream | **PITR** — restore to timestamp / LSN |

MariaDB analog: dumps + binary logs for point-in-time. libSQL/file: copy the file **after** clean checkpoint — not a multi-writer HA story ([DB-04](DB-04-sqlite-libsql.md)).

### PITR mental model

```text
1. Take base backup (Sunday 02:00)
2. Archive WAL continuously to object storage
3. Incident Tuesday 14:37 — bad DELETE
4. Restore base + replay WAL to 14:36
```

Managed offerings (RDS, Cloud SQL, Neon, etc.) often package this — you still own **drill cadence** and credentials.

### HA patterns (year-1)

```mermaid
flowchart TB
  API[Hono API replicas] --> Primary[(Primary - writes)]
  API -.->|read-only routes optional| Replica[(Hot standby / replica)]
  Primary -->|async replication| Replica
```

| Pattern | Use | Watch |
|---------|-----|-------|
| Single primary + automated backups | Default year-1 | Restore drill monthly |
| Primary + async read replica | Scale reads / reporting | Replication lag; don’t write to replica |
| Multi-AZ managed failover | Shrink RTO for AZ loss | Failover ≠ protection from bad DDL/DELETE |
| Multi-region active-active | Rare early | Conflict design — usually overkill |

### Read replicas & the app

- Default: all writes + most reads to **primary** until lag SLOs exist.
- Optional: reporting / heavy list analytics → replica connection string in config — **not** the same pool as writes.
- Never assume read-your-writes on a lagging replica after create-listing.

### Restore drill (non-negotiable)

```text
Quarterly (at least):
1. Restore backup to isolated instance
2. Run migrations if needed ([DB-05](DB-05-migrations.md))
3. Point a staging API at it; smoke login + list listings
4. Record time-to-green → compare to RTO
```

### Worst vs best

```text
❌ “Backups enabled” checkbox, never restored
✅ Calendar drill with owner + runbook
❌ Only snapshot disk; no WAL → large RPO
✅ Snapshot + continuous archive for prod Postgres
❌ Failover to replica that was also logically corrupted
✅ PITR / delayed replica for “oops” protection
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Backup succeeds, restore fails (encryption/key) | Store keys in vault; test decrypt path |
| Migration applied on prod, not in backup chain | Versioned migrations; restore then migrate forward |
| Replica promoted with stale data | Document lag; fencing; app freeze writes during failover |
| libSQL file “backed up” while writer open | Quiesce or use engine-supported backup API |

### Logical CQRS lite

Separating **read models** (replica or derived store) is optional. Don’t invent Kafka CQRS before indexes, pools, and backups are boring ([DB-06](DB-06-indexes-explain.md), [SA-10](../01-system-architecture/SA-10-capacity.md)).

### Security

- Backups contain PII — encrypt at rest; restrict who can restore.
- Prod dump ≠ local laptop without redaction.

### Test seams

- Automated “restore to ephemeral env” in CI/CD later (Phase 6).
- Alert if WAL archive lag > RPO budget.
- Chaos: stop primary in staging; measure failover.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 | Managed Postgres + PITR + monthly restore drill |
| Spend | Pay for backup retention before a second region |
| Narrative | Board hears RPO/RTO + last drill date, not vendor logos |

**ADR triggers:** multi-region · required read replicas · backup retention policy · delayed replica for ransomware/oops.

**Automate:** backup success metrics; restore pipeline; on-call runbook link in `#incidents`.

**Cost:** untested backups are a latent company-ending bug.

---

## Exercises

1. **Dummy:** State one RPO and one RTO you’d accept for marketplace listings year-1.
2. **Working:** Outline a restore drill from “bad DELETE at 14:37” using base + WAL.
3. **CTO memo:** Buy multi-AZ failover now vs invest in restore automation first — pick one and why.

## Related

- [DB-10 CTO engine pick](DB-10-cto-engine-pick.md) · [DB-05 Migrations](DB-05-migrations.md) · [SA-10 Capacity](../01-system-architecture/SA-10-capacity.md)
- Phase 5 platform (Compose → K8s) owns *where* the primary runs — this lesson owns *recoverability*
