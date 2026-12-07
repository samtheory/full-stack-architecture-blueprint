# Knowledge priority — basic → advanced

Use this when `COURSE.md` feels like a catalog. **Study in order within each band.** Skip P2 until P0/P1 feel natural in this monorepo (Next · Hono · ports/adapters).

**Related:** [`COURSE.md`](COURSE.md) · [`README.md`](README.md) · **guided page-by-page:** [`guided-study/README.md`](guided-study/README.md) · progress [`STUDY-PROGRESS.md`](STUDY-PROGRESS.md) · course [`TRACKS.md`](../course/TRACKS.md)

---

## How to use

| Band | Goal | When you’re ready to leave |
|------|------|----------------------------|
| **P0 · Basic** | Vocabulary + where files go | You can draw the boxes and place a thin slice |
| **P1 · Intermediate** | Boundaries that survive change | You can test without DB/HTTP and name failure modes |
| **P2 · Advanced** | Scale, reliability, judgment | You can write an ADR: adopt / defer / reject |

```mermaid
flowchart TB
  P0[P0 Basic] --> P1[P1 Intermediate]
  P1 --> P2[P2 Advanced]
  P0 --> SOLID[solid/]
  P0 --> Styles[architecture-styles/]
  P0 --> React[react-rendering/]
  P1 --> Patterns[design-patterns/]
  P2 --> Combo[combination + rules]
```

---

## Cross-cutting recommended sprint (3–4 weeks)

| Week | Focus | Pages (in order) |
|------|--------|------------------|
| 1 | Foundations | Coupling/cohesion → SOLID S→D → DI → Repository → Adapter |
| 2 | System shape | Layered → Vertical slice → Hexagonal → Modular monolith → Monorepo |
| 3 | Frontend + React | FSD → modern React → state/rerenders → data fetching → concurrent |
| 4 | Domain + edges | DDD skim → Event-driven → Outbox → CQRS (logical) → ACL → Circuit breaker → Rules + combination |

Daily habit: **Dummy → Working snippet rewrite → one CTO question**.  
Or follow a session file: open [`guided-study/week-01/`](guided-study/week-01/README.md) and say **`next`** in chat.

---

## 1. SOLID — priority

| Pri | Page | Why now |
|-----|------|---------|
| P0 | [00-coupling-cohesion](solid/00-coupling-cohesion.md) | Language before acronyms |
| P0 | [01-S](solid/01-S.md) → [05-D](solid/05-D.md) | Core five, in order |
| P1 | [dependency-injection](design-patterns/dependency-injection.md) | How DIP shows up in Hono |
| P2 | [06-when-solid-hurts](solid/06-when-solid-hurts.md) | Stop cargo-culting |

**Defer:** inventing a sixth “principle”; memorizing definitions without a monorepo example.

---

## 2. Architecture styles — priority

| Pri | Page | Why now |
|-----|------|---------|
| P0 | [layered](architecture-styles/layered.md) | First separation |
| P0 | [vertical-slice](architecture-styles/vertical-slice.md) | How this repo cuts features |
| P0 | [hexagonal](architecture-styles/hexagonal.md) | Ports/adapters = multi-DB story |
| P0 | [modular-monolith](architecture-styles/modular-monolith.md) | Year-1 default |
| P0 | [monorepo](architecture-styles/monorepo.md) | `apps/` vs `packages/` |
| P1 | [clean](architecture-styles/clean.md) | Dependency rule clarity |
| P1 | [feature-sliced-design](architecture-styles/feature-sliced-design.md) | Frontend layout |
| P1 | [bff](architecture-styles/bff.md) | Next as façade, not domain |
| P1 | [domain-driven-design](architecture-styles/domain-driven-design.md) | Only where complexity pays |
| P1 | [event-driven](architecture-styles/event-driven.md) | Async side effects |
| P1 | [transactional-outbox](architecture-styles/transactional-outbox.md) | Reliable events without dual-write lies |
| P1 | [anti-corruption-layer](architecture-styles/anti-corruption-layer.md) | Foreign models stay out |
| P1 | [cqrs](architecture-styles/cqrs.md) | Logical before physical |
| P2 | [microservices](architecture-styles/microservices.md) | Contrast / cost |
| P2 | [event-sourcing](architecture-styles/event-sourcing.md) | Rare; high cost |
| P2 | [strangler-fig](architecture-styles/strangler-fig.md) | Migration |
| P2 | [self-contained-systems](architecture-styles/self-contained-systems.md) · [soa](architecture-styles/soa.md) · [serverless](architecture-styles/serverless.md) · [api-gateway](architecture-styles/api-gateway.md) · [plugin-microkernel](architecture-styles/plugin-microkernel.md) | Topology menu |
| P2 | [architecture-rules](architecture-styles/architecture-rules.md) · [combination guide](architecture-styles/architecture-combination-guide.md) · [stack recommendations](architecture-styles/react-next-hono-recommendations.md) | Decide & enforce |

---

## 3. Design patterns — priority

Do **not** memorize the full GoF list first. Learn by pressure.

| Pri | Page | Pressure it solves |
|-----|------|--------------------|
| P0 | [repository](design-patterns/repository.md) | Persist without SQL leak |
| P0 | [adapter](design-patterns/adapter.md) | Vendor/DB at the edge |
| P0 | [dependency-injection](design-patterns/dependency-injection.md) | `createApp(deps)` |
| P0 | [strategy](design-patterns/strategy.md) | Swap algorithms |
| P0 | [factory](design-patterns/factory.md) | Driver / object choice |
| P1 | [unit-of-work](design-patterns/unit-of-work.md) | Multi-repo commit boundary |
| P1 | [facade](design-patterns/facade.md) | Thin orchestration API |
| P1 | [decorator](design-patterns/decorator.md) / [proxy](design-patterns/proxy.md) | Cross-cutting without inheritance soup |
| P1 | [command](design-patterns/command.md) · [observer](design-patterns/observer.md) · [state](design-patterns/state.md) | Workflow / events / lifecycle |
| P1 | [circuit-breaker](design-patterns/circuit-breaker.md) | Protect against cascading failure |
| P1 | [chain-of-responsibility](design-patterns/chain-of-responsibility.md) | Middleware pipelines |
| P2 | Rest of catalog ([README](design-patterns/README.md)) | When the problem appears |

**Defer until needed:** Visitor, Flyweight, Prototype, Memento (keep as reference).

---

## 4. React rendering — priority

| Pri | Page | Why now |
|-----|------|---------|
| P0 | [modern-lifecycle](react-rendering/modern-lifecycle.md) | Default mental model |
| P0 | [state-and-rerenders](react-rendering/state-and-rerenders.md) | Where state lives; what re-renders |
| P1 | [effects-and-sync](react-rendering/effects-and-sync.md) | Effects, cleanup, `useEffectEvent` |
| P1 | [data-fetching-suspense](react-rendering/data-fetching-suspense.md) | RSC / client fetch / Suspense |
| P2 | [concurrent-transitions](react-rendering/concurrent-transitions.md) | `startTransition`, deferred values |
| P2 | [legacy-class-lifecycle](react-rendering/legacy-class-lifecycle.md) | Comparison only |

---

## Done when

You can, without notes:

1. Place a “create listing” slice across Next → Hono → port → adapter.
2. Name one SOLID violation and the cheaper fix.
3. Explain why year-1 is modular monolith + hexagonal edges, not microservices + event sourcing.
4. Say when an effect is wrong and what to use instead (RSC, event handler, transition).

Then return to course capstones: [SA-14](../course/01-system-architecture/SA-14-capstone-c4-adr.md) · [CTO-12](../course/12-cto-executive/CTO-12-capstone-marketplace.md).
