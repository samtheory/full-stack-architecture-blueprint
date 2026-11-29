# DB-10 — CTO: pick engine per environment

| Field | Value |
|-------|--------|
| Category | 04-data-stores |
| Status | `complete` |
| Stack | libSQL · PostgreSQL · MariaDB · `DATABASE_DRIVER` · ADR 0002 |
| Prereqs | [DB-04](DB-04-sqlite-libsql.md) · [DB-08](DB-08-port-adapters.md) · [DB-09](DB-09-backups-ha.md) |
| Related Docs | [ADR 0002](../../tech-space/decisions/0002-database-adapters.md) · [`../../tech-space/database-abstraction.md`](../../tech-space/database-abstraction.md) · [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md) |

## Learning outcomes

- Pick a **default engine per environment** without forking domain rules.
- Defend this blueprint’s stance: **libSQL local → Postgres prod** (+ MariaDB when forced).
- Write an **ADR-ready** engine matrix (cost, ops, skills, lock-in).
- Know what “supporting three engines” costs in CI and people time.

---

## 1. Dummy

One **port**, many **drivers**. Environments choose a driver; the company chooses a **system of record**.

```mermaid
flowchart LR
  Dev[Local / CI unit] --> Lib[libSQL / memory]
  Staging[Staging] --> PG[(PostgreSQL)]
  Prod[Production] --> PG
  Legacy[Customer mandate] --> MD[(MariaDB)]
  Lib --> Port[ListingsRepository]
  PG --> Port
  MD --> Port
```

**Why the choice matters:** ops cost, backup story ([DB-09](DB-09-backups-ha.md)), hiring, and whether adapters stay honest ([ADR 0002](../../tech-space/decisions/0002-database-adapters.md)).

---

## 2. When to use / when not

| Choice | Prefer when | Avoid when |
|--------|-------------|------------|
| **libSQL/SQLite** | Local DX, fast CI, edge/single-node demos | Multi-writer prod API |
| **PostgreSQL** | Default server/prod for this blueprint | Org forbids it with no escape |
| **MariaDB/MySQL** | Customer/hosting standard | “Fourth dialect for fun” with no tests |
| **Memory fake** | Pure use-case unit tests | Only test suite (skip integration) |

### Blueprint defaults (do not silently replace)

| Environment | Driver | Notes |
|-------------|--------|-------|
| Unit tests | `memory` | No I/O |
| Local slice | `libsql` | File or memory URL ([DB-04](DB-04-sqlite-libsql.md)) |
| Integration CI | `libsql` + `postgres` (+ `mariadb` if claimed) | Matrix cost |
| Staging / prod | `postgres` | Backups/PITR ([DB-09](DB-09-backups-ha.md)) |
| Special tenant | `mariadb` | Only with contract tests green |

---

## 3. Working

### Decision matrix

| Criterion | libSQL | Postgres | MariaDB |
|-----------|--------|----------|---------|
| Local zero-Docker | Excellent | Compose/managed | Compose |
| Prod HA / PITR ecosystem | Weak as multi-instance SoR | Strong | Strong (MySQL-family ops) |
| Dialect teaching value | Affinity / locks | Types, JSONB, EXPLAIN | Meaningful diffs ([DB-03](DB-03-mariadb-differences.md)) |
| Hiring familiarity | Mixed | High | High in some markets |
| This course signal | First adapter | Primary server story | Escape hatch |

### Config shape

```bash
# .env.example (illustrative)
DATABASE_DRIVER=libsql          # local
DATABASE_URL=file:./data/app.db

# staging/prod
# DATABASE_DRIVER=postgres
# DATABASE_URL=postgres://...
```

Composition root validates driver ∈ allowlist ([DB-08](DB-08-port-adapters.md)). Feature flags must not invent a fourth SoR.

### Evolution path

```text
1. memory → prove use cases
2. libSQL → vertical slice on laptop (walkthrough 07)
3. Postgres → staging parity with prod
4. MariaDB → only if ADR + CI matrix funded
```

### Cost of “we support all three in prod”

| Cost | Reality |
|------|---------|
| Migrations | Per-vendor trees ([DB-05](DB-05-migrations.md)) |
| CI minutes | 3× integration jobs |
| On-call | 3× failure modes |
| Features | Lowest-common-denominator pressure |

**CTO move:** support three in **adapters/tests**; run **one** in production unless revenue requires otherwise.

### Worst vs best

```text
❌ Prod on SQLite file share “because adapters exist”
✅ Prod Postgres; libSQL for local; port unchanged
❌ Different business rules per driver
✅ Same domain; dialect only in packages/db
❌ Silent driver fallback
✅ Boot fail on unknown DATABASE_DRIVER
```

---

## 4. Rich

### Failure modes

| Failure | Fix |
|---------|-----|
| Staging Postgres, prod MariaDB drift | Same driver family staging↔prod |
| “Works on libSQL” only | Block release on Postgres contract suite |
| Managed vendor lock (extensions) | Document extensions in ADR; keep port clean |
| Backup story ignored in engine pick | Engine choice includes RPO tooling ([DB-09](DB-09-backups-ha.md)) |

### Alternatives considered

| Option | Trade-off |
|--------|-----------|
| Postgres everywhere including laptops | Heavier DX; excellent parity |
| Prisma multi-provider | Faster DX; hides differences this course teaches |
| Single ORM “universal” SQL | False portability |
| MariaDB-only prod | Valid if org-standard — write ADR; keep Postgres adapter optional |

### Test seams

- Boot test: reject `DATABASE_DRIVER=oracle`.
- Matrix badge in README: which drivers are **claimed** vs **aspirational**.
- Restore drill only required for the **prod** engine.

---

## 5. Professional / CTO

| Stance | Guidance |
|--------|----------|
| Year-1 SoR | **PostgreSQL** |
| Year-1 laptop | **libSQL** (+ memory tests) |
| MariaDB | Fund when a deal/ops standard requires it |
| Narrative | “One port, deliberate drivers” — not “database-agnostic magic” |

**ADR triggers:** changing prod SoR · adding MariaDB to CI · allowing libSQL in a hosted preview · adopting Turso/remote libSQL as staging.

**Automate:** env allowlists per deploy stage; CI matrix matches claims in docs.

**Executive one-liner:** “We standardize on Postgres in production; adapters exist so local DX and rare customer constraints don’t rewrite the domain.”

---

## Exercises

1. **Dummy:** Fill driver for local / staging / prod in one row each.
2. **Working:** Draft three ADR bullets: decision, consequences, rejected alternative.
3. **CTO memo (½ page):** Recommend year-1 engines for this marketplace blueprint + one metric that would force MariaDB into prod.

## Related

- [DB-09 Backups/HA](DB-09-backups-ha.md) · [DB-08 Port+adapters](DB-08-port-adapters.md) · [ADR 0002](../../tech-space/decisions/0002-database-adapters.md)
- Next course phase: [Phase 5 — Platform](../PLAN.md) (`implement Phase 5 wave 5.1`)

---

## Phase 4 exit

After DB-01–DB-10 you can: model SQL, speak Postgres/MariaDB/libSQL honestly, migrate and index with evidence, wrap multi-writes in transactions, implement ADR 0002 ports/adapters, and defend backups + engine choice as a CTO.

**Next:** [Phase 5 — Platform (Docker → K8s → Terraform)](../05-platform-infra/README.md).
