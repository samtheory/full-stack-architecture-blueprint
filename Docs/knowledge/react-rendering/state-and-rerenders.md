# State location & re-renders

## What it is

**Where state lives** (local component, lifted parent, URL, server/RSC payload, client cache) decides **who re-renders** and how hard features are to share across Next and Capacitor.

## Problem it solves

“Everything in context” and “fetch in every leaf” create unnecessary re-renders, waterfalls, and duplicated sources of truth.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart TB
  URL[URL search/params] --> Page
  Server[RSC / loader data] --> Page
  Local[useState in leaf] --> Widget
  Cache[Query cache] --> Widget
  Page --> Widget
```

**Why it exists:** pick the narrowest state that matches the lifetime of the UI concern.

---

## 2. When to use / when not

| Put state here | Prefer this when | Avoid when |
|----------------|------------------|------------|
| `useState` in leaf | Ephemeral UI (open/closed) | Needs deep linking |
| URL | Filters, tabs, shareable views | Secrets / huge blobs |
| Server/RSC | First paint truth | Highly interactive local draft only |
| Client cache (TanStack Query) | Cross-widget client freshness | Simple one-shot RSC page |
| Context | Stable DI-like values / auth session | High-frequency hover state |

---

## 3. Working — monorepo habits

```tsx
// ❌ Mega context updates → whole tree re-renders
// ✅ Local state for widgets; URL for filters; server for listing truth
```

```tsx
// Derived during render — don’t sync with effects
const remaining = total - done;
```

Pair with [FE-02](../../course/03-frontend-react-next/FE-02-hooks-state.md).

---

## 4. Rich — re-render control

| Technique | Use | Abuse |
|-----------|-----|--------|
| Split components | Isolate high-churn leaves | Premature file spam |
| `memo` | Stable props, measured gain | Default on every component |
| Keys | Reset state on identity change | Random keys → remount storm |

**Failure:** prop drilling 8 levels → feature folder + composition, not automatic Context.

---

## 5. Professional / CTO

State architecture is an NFR for UX performance. Measure CWV/INP before mandating memo culture ([FE-08](../../course/03-frontend-react-next/FE-08-performance.md)).

**ADR triggers:** adopting a global client store; URL as source of truth for checkout steps.

---

## Related

- [modern-lifecycle](modern-lifecycle.md) · [effects-and-sync](effects-and-sync.md) · [data-fetching-suspense](data-fetching-suspense.md)

## Where in this repo

**P0** after modern lifecycle — [`../PRIORITY.md`](../PRIORITY.md).
