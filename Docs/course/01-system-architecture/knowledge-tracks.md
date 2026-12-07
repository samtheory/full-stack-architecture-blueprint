# Knowledge tracks index (architecture depth)

Wave **1.2** wiring page: study **judgment** lessons in this folder, then dive into [`../../knowledge/COURSE.md`](../../knowledge/COURSE.md) for styles and patterns. Do **not** duplicate those essays here.

## How to use

1. Complete [SA-01](SA-01-what-architecture-is.md) → [SA-02](SA-02-nfrs.md) → [SA-03](SA-03-c4.md) → [SA-10](SA-10-capacity.md).
2. Walk knowledge tracks below (Dummy→CTO already on most pages).
3. Return here for [SA-09](SA-09-integration-patterns.md) / [SA-11](SA-11-evolutionary-fitness.md) / [SA-14](SA-14-capstone-c4-adr.md).

---

## Map: course SA-* ↔ knowledge COURSE

| Course topic | Knowledge track / page | Status |
|--------------|------------------------|--------|
| SA-04 Styles catalog | [architecture-styles README](../../knowledge/architecture-styles/README.md) · COURSE Track B–E | link |
| SA-05 Modular monolith vs microservices | [modular-monolith](../../knowledge/architecture-styles/modular-monolith.md) · [microservices](../../knowledge/architecture-styles/microservices.md) | link |
| SA-06 Hexagonal / Clean / layered | [hexagonal](../../knowledge/architecture-styles/hexagonal.md) · [clean](../../knowledge/architecture-styles/clean.md) · [layered](../../knowledge/architecture-styles/layered.md) | link |
| SA-07 DDD | [domain-driven-design](../../knowledge/architecture-styles/domain-driven-design.md) · COURSE Track C | link |
| SA-08 Events / CQRS / ES | [event-driven](../../knowledge/architecture-styles/event-driven.md) · [cqrs](../../knowledge/architecture-styles/cqrs.md) · [event-sourcing](../../knowledge/architecture-styles/event-sourcing.md) | link |
| SA-12 Rules enforcement | [architecture-rules](../../knowledge/architecture-styles/architecture-rules.md) | link |
| SA-13 Combinations + stack | [combination guide](../../knowledge/architecture-styles/architecture-combination-guide.md) · [react-next-hono recommendations](../../knowledge/architecture-styles/react-next-hono-recommendations.md) | link |
| Patterns / SOLID / React depth | [`PRIORITY.md`](../../knowledge/PRIORITY.md) · COURSE A/D/F · solid · design-patterns · react-rendering | link |

---

## Recommended study sprint (1–2 weeks)

Prefer [`../../knowledge/PRIORITY.md`](../../knowledge/PRIORITY.md) or **page-by-page guided sessions** [`../../knowledge/guided-study/`](../../knowledge/guided-study/README.md) (say `next` in chat). Short sprint:

| Day focus | Do |
|-----------|----|
| 1 | SA-01, SA-02 |
| 2 | SA-03 + draw L1/L2 for this repo |
| 3 | Knowledge P0: coupling → SOLID S–D → DI → Repository ([PRIORITY](../../knowledge/PRIORITY.md)) |
| 4 | Track B P0: layered → vertical slice → hexagonal → modular monolith |
| 5 | SA-10 + skim microservices (contrast only) |
| 6 | Track G: rules + recommendations |
| 7 | React P0–P1 (modern → state → effects → fetching) or Track C outbox/ACL |

```mermaid
flowchart LR
  SA[SA-01..03, SA-10] --> KA[knowledge COURSE A–B]
  KA --> Rules[architecture-rules]
  Rules --> Cap[Later SA-14 capstone]
```

## Gaps filled by this category (not only knowledge)

| Gap | Lesson |
|-----|--------|
| What architecture means | SA-01 |
| NFRs / quality attributes | SA-02 |
| C4 diagramming | SA-03 |
| Capacity / bottlenecks | SA-10 |
| Integration patterns | [SA-09](SA-09-integration-patterns.md) — **complete** |
| Evolutionary architecture | [SA-11](SA-11-evolutionary-fitness.md) — **complete** |
| Capstone C4 + ADRs | [SA-14](SA-14-capstone-c4-adr.md) — **complete** (Phase 1.3) |

## Related

- [`../../knowledge/COURSE.md`](../../knowledge/COURSE.md)
- [`../../tech-space/project-blueprint.md`](../../tech-space/project-blueprint.md)
- [`../TRACKS.md`](../TRACKS.md) Track A
