# Master roadmap

Follow **top → bottom**. Parallel lanes are optional; bold is the default spine after the knowledge sprint.

```text
┌─────────────────────────────────────────────────────────────┐
│  START JOURNEY                                              │
│  Docs/start-journey/  ← you are in the hub                  │
└───────────────────────────┬─────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
   LANE A · BUILD      LANE B · STUDY      LANE C · PRODUCT
   (default next)      (career+concepts)   (truth docs)
        │                   │                   │
        ▼                   ▼                   ▼
```

---

## Spine (recommended order for *this* repo)

| Phase | Name | What you do | Entry |
|-------|------|-------------|--------|
| **0** | Orient | Know folders; don’t read everything | [MAP.md](MAP.md) · [`.brain/INDEX.md`](../.brain/INDEX.md) |
| **1** | Foundations (optional if strong) | HTTP · TS · Git · Debug | [course/00-foundations](../course/00-foundations/README.md) |
| **2** | Architecture judgment | What architecture is · NFRs · C4 | [SA-01](../course/01-system-architecture/SA-01-what-architecture-is.md) → [knowledge-tracks](../course/01-system-architecture/knowledge-tracks.md) |
| **3** | Base knowledge sprint | SOLID → styles → patterns → React | [PRIORITY.md](../knowledge/PRIORITY.md) · [guided-study](../knowledge/guided-study/README.md) — **done ✅** |
| **4** | **Build marketplace** | Monorepo → React → Hono → contracts → slices | [walkthrough](../walkthrough/README.md) — **in progress** |
| **5** | Stack depth | Backend / FE / data as needed while building | [TRACKS.md](../course/TRACKS.md) Track S |
| **6** | Capstone judgment | C4 + ADR for *this* blueprint | [SA-14](../course/01-system-architecture/SA-14-capstone-c4-adr.md) |
| **7** | Architect / CTO | Platform, delivery, leadership, executive | Tracks A → C in [TRACKS.md](../course/TRACKS.md) |

---

## Lane A — Build (Marketplace path)

Do these in order. Mark [PROGRESS.md](PROGRESS.md) as you go.

| # | Step | Status hint |
|---|------|-------------|
| 1 | [01-monorepo-setup](../walkthrough/01-monorepo-setup/README.md) | done in repo |
| 2 | [react-app-setup](../walkthrough/react-app-setup/README.md) | **done** |
| 3 | [hono-server-setup](../walkthrough/hono-server-setup/README.md) | server code already exists — verify health + walkthrough acceptance |
| 4 | [package-setup](../walkthrough/package-setup/README.md) | **done** — `@marketplace/contracts` |
| 5 | [clouds/market-place-server](../clouds/market-place-server/README.md) | folder structure → Postgres → Drizzle → listing slice |

Blueprint teaching path (todo / multi-DB / Next): optional reference in [walkthrough README](../walkthrough/README.md) — not required for marketplace.

---

## Lane B — Study

### B1 · Career course (`Docs/course`)

| Track | Audience | Link |
|-------|----------|------|
| **S** | Senior full-stack | [TRACKS.md](../course/TRACKS.md#track-s--senior-full-stack-engineer-610-weeks-of-focused-study) |
| **A** | Software architect | [TRACKS.md](../course/TRACKS.md#track-a--software-architect-add-after-s) |
| **C** | CTO-ready | [TRACKS.md](../course/TRACKS.md#track-c--cto-ready-add-after-a) |
| **K** | Knowledge-only | [TRACKS.md](../course/TRACKS.md#track-k--knowledge-only-architecture-sprint) |

Category index: [course/README.md](../course/README.md) · implementation waves: [course/PLAN.md](../course/PLAN.md)

### B2 · Base knowledge (`Docs/knowledge`)

| Path | Link |
|------|------|
| Priority basic → advanced | [PRIORITY.md](../knowledge/PRIORITY.md) |
| Page-by-page sessions | [guided-study/README.md](../knowledge/guided-study/README.md) |
| Progress log | [STUDY-PROGRESS.md](../knowledge/STUDY-PROGRESS.md) |
| Full concept catalog | [COURSE.md](../knowledge/COURSE.md) |
| SOLID / styles / patterns / React | [knowledge/README.md](../knowledge/README.md) |

---

## Lane C — Product & decisions

| Doc set | Link |
|---------|------|
| Project blueprint | [tech-space/project-blueprint.md](../tech-space/project-blueprint.md) |
| ADRs / decisions | [tech-space/decisions](../tech-space/decisions/README.md) |
| Marketplace thinking (FA/EN) | [thinking/marketplace-fa-en-architecture.md](../thinking/marketplace-fa-en-architecture.md) |
| Cloud server docs | [clouds/market-place-server](../clouds/market-place-server/README.md) |
| Worked examples | [examples/](../examples/README.md) |

---

## Mermaid — big picture

```mermaid
flowchart TB
  Hub[start-journey]
  Hub --> Orient[Orient .brain + MAP]
  Orient --> K[Knowledge PRIORITY sprint]
  K --> Build[Walkthrough Marketplace]
  Build --> Stack[Course Track S as needed]
  Stack --> Cap[SA-14 Capstone]
  Cap --> Arch[Track A Architect]
  Arch --> CTO[Track C CTO]
  Build -.-> Product[tech-space / clouds / thinking]
  K -.-> Product
```

---

## What already existed (so you don’t double-read)

| Existing | Covers | Missing vs this hub |
|----------|--------|---------------------|
| [Docs/README.md](../README.md) | Folder purposes | No phased “you are here” spine |
| [course/TRACKS.md](../course/TRACKS.md) | Career study paths | Not build + knowledge progress |
| [knowledge/PRIORITY.md](../knowledge/PRIORITY.md) | Concept order | Not course/walkthrough |
| [guided-study](../knowledge/guided-study/README.md) | Page sessions | Knowledge only |
| [walkthrough](../walkthrough/README.md) | Build steps | Not study lanes |
| [resume-architect.md](../../resume-architect.md) | Cross-PC handoff | Points at next action; not full map |

**This folder unifies them.** Prefer starting here; drill into the links above.
