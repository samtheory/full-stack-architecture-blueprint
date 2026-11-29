# CTO-11 — Multi-product / multi-region complexity

| Field | Value |
|-------|--------|
| Category | 12-cto-executive |
| Status | `complete` |
| Stack | Multi-product · multi-region · modular monolith limits · data residency |
| Prereqs | [CTO-10](CTO-10-innovation-exploitation.md) · [CTO-04](CTO-04-org-design.md) · [SA-05 modular monolith](../01-system-architecture/knowledge-tracks.md) |
| Related Docs | [CTO-06 Vendors](CTO-06-vendors-cloud.md) · [SEC-09 Privacy](../07-security/SEC-09-privacy-basics.md) · [PL platform](../05-platform-infra/README.md) |

## Learning outcomes

- Spot when **second product** or **second region** changes architecture assumptions.
- Prefer modular monolith + clear bounded contexts before distributed sprawl.
- Account for data residency, latency, and org topology.
- Sequence complexity: product first, region when revenue/compliance demands.

---

## 1. Dummy

```mermaid
flowchart TB
  Core[Marketplace core]
  Core --> P2[Second product?]
  Core --> R2[Second region?]
  P2 --> BC[Bounded contexts]
  R2 --> Data[Data residency + lag]
```

**Why it exists:** premature multi-everything multiplies failure modes.

---

## 2. When to use / when not

| Add product/region | Wait |
|--------------------|------|
| Clear P&L + team | “Maybe someday” on slides |
| Legal residency requirement | Fashion multi-region HA |

---

## 3. Working — decision order

```text
1. One product, one region, modular monolith
2. Second product → bounded context / package boundary
3. Second region → data + traffic plan + ADR
4. Split deployables only with proven pain
```

### Complexity tax

| Dimension | Cost |
|-----------|------|
| Multi-product | Shared auth? shared catalog? org ownership |
| Multi-region | Replication, conflict, support hours, FinOps |

### Worst vs best

```text
❌ Microservices per region on day 1
✅ Single SoR; expand with ADRs ([DB-10](../04-data-stores/README.md))
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Shared DB spaghetti across products | Context map + ACL ([SA-09](../01-system-architecture/SA-09-integration-patterns.md)) |
| Active-active without need | Active-passive / single writer first |
| Org mismatch | Team per context ([CTO-04](CTO-04-org-design.md)) |

---

## 5. Professional / CTO

Multi-* is a **business strategy with an eng bill**. Price it explicitly for board. Year-1 marketplace: resist until forced by customers or law.

**ADR triggers:** second product launch; first multi-region write path.

---

## Exercises

1. **Dummy:** One reason to add a region vs a product.
2. **Working:** Checklist before second product shares the monolith.
3. **CTO memo:** Cost narrative for multi-region to CEO.

## Related

- [CTO-10 Innovation](CTO-10-innovation-exploitation.md) · [CTO-12 Capstone](CTO-12-capstone-marketplace.md) · [CTO-04 Org](CTO-04-org-design.md)
