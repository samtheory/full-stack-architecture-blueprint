# Effects, sync & `useEffectEvent`

## What it is

`useEffect` runs **after commit** for synchronizing with an external system. Most “sync React state to React state” effects are mistakes. `useEffectEvent` (when available in your React version) extracts non-reactive event logic from effect deps pain.

## Problem it solves

Infinite loops, stale closures, race conditions, and “fetch on mount” culture that fights RSC/BFF.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart LR
  Render[Render pure] --> Commit[Commit DOM]
  Commit --> Effect[Effect sync external]
  Effect -->|cleanup| External[Network / DOM / widget]
```

**Why it exists:** keep render pure; confine impurity to a lifecycle you can clean up.

---

## 2. When to use / when not

| Effect is appropriate | Prefer something else |
|-----------------------|------------------------|
| Subscribe to WebSocket | Derive value during render |
| Integrate non-React widget | Event handler for user actions |
| Sync to `document.title` | Fetch for SSR/RSC page data |

---

## 3. Working

```tsx
// ❌ Sync state→state
useEffect(() => setFull(first + " " + last), [first, last]);
// ✅
const full = `${first} ${last}`;
```

```tsx
// ✅ External sync with cleanup
useEffect(() => {
  const sub = api.subscribe(id, handler);
  return () => sub.unsubscribe();
}, [id]);
```

Fetching: prefer Server Components / route handlers / TanStack Query — see [data-fetching-suspense](data-fetching-suspense.md).

---

## 4. Rich — races & Effect Events

| Failure | Fix |
|---------|-----|
| Stale response applies | AbortController / ignore flag |
| Effect re-fires too often | Narrow deps; don’t put unstable objects inline |
| “Missing dep” vs stale | `useEffectEvent` for event logic that shouldn’t retrigger |

**Test seam:** extract subscription helper; unit-test without rendering when pure.

---

## 5. Professional / CTO

Ban “useEffect as data layer” in review checklists for App Router apps. Cost of wrong effects: flaky UX and hard bugs.

**ADR triggers:** adopting experimental `useEffectEvent` baselines; data library choice.

---

## Related

- [modern-lifecycle](modern-lifecycle.md) · [state-and-rerenders](state-and-rerenders.md) · [FE-03](../../course/03-frontend-react-next/FE-03-data-fetching.md)

## Where in this repo

**P1** — [`../PRIORITY.md`](../PRIORITY.md).
