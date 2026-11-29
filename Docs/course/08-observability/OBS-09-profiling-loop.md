# OBS-09 — Performance profiling loop

| Field | Value |
|-------|--------|
| Category | 08-observability |
| Status | `complete` |
| Stack | Measure · hypothesize · profile · fix · re-measure |
| Prereqs | [OBS-03](OBS-03-red-use-metrics.md) · [OBS-04](OBS-04-distributed-tracing.md) · [FE-08](../03-frontend-react-next/FE-08-performance.md) |
| Related Docs | [SA-10 Capacity](../01-system-architecture/SA-10-capacity.md) · [DB-06 Indexes](../04-data-stores/DB-06-indexes-explain.md) · [QA-08 Load](../09-quality-testing/QA-08-load-soak.md) |

## Learning outcomes

- Run a **closed loop**: metric → hypothesis → evidence → change → verify.
- Prefer traces + EXPLAIN + CWV over guessing.
- Separate frontend, API, and DB bottlenecks.
- Know when load tests ([QA-08](../09-quality-testing/QA-08-load-soak.md)) belong in the loop.

---

## 1. Dummy

```mermaid
flowchart LR
  Slow[Users say slow] --> Metric[Which SLI?]
  Metric --> Hyp[Hypothesis]
  Hyp --> Evidence[Trace / profile / EXPLAIN]
  Evidence --> Fix[Change]
  Fix --> Metric
```

**Why it exists:** optimizing the wrong layer wastes weeks.

---

## 2. When to use / when not

| Profile when | Don’t premature-optimize |
|--------------|--------------------------|
| SLO latency burning | Micro-benchmarks with no user path |
| Regressions after ship | “Feels slow” with no measurement |

---

## 3. Working — layer map

| Layer | Tooling idea |
|-------|--------------|
| Web | CWV, waterfalls ([FE-08](../03-frontend-react-next/FE-08-performance.md)) |
| API | RED + traces ([OBS-03](OBS-03-red-use-metrics.md), [OBS-04](OBS-04-distributed-tracing.md)) |
| DB | EXPLAIN, indexes ([DB-06](../04-data-stores/DB-06-indexes-explain.md)) |

### Worst vs best

```text
❌ Rewrite in Rust because “perf”
✅ Trace shows N+1 → fix query / batch
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Local fast, prod slow | Prod-like data + tracing |
| Fix without baseline | Record p95 before/after |
| Cache as first move | Prove read path cost first |

---

## 5. Professional / CTO

Perf work needs a **budget tied to SLOs**, not infinite polish. Capacity planning ([SA-10](../01-system-architecture/SA-10-capacity.md)) sets expectations; profiling finds the lever.

**ADR triggers:** APM vendor; mandatory perf budget on money paths.

---

## Exercises

1. **Dummy:** Order the profiling loop steps.
2. **Working:** Hypothesis list for slow listing search.
3. **CTO memo:** When you’d stop optimizing.

## Related

- [OBS-10 Reliability product](OBS-10-cto-reliability-product.md) · [OBS-08 Chaos](OBS-08-chaos-lite.md)
