# Concurrent UI: transitions & deferred values

## What it is

React concurrent features let you mark updates as **urgent** (typing, clicks) vs **transitional** (filtering a big list). `startTransition`, `useTransition`, and `useDeferredValue` keep input snappy while heavy renders catch up.

## Problem it solves

Typing into a search box feels janky because every keystroke synchronically re-renders a huge results tree.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart LR
  Type[Keystroke — urgent] --> Input[Input state]
  Type --> Trans[startTransition]
  Trans --> Heavy[Heavy results render]
```

**Why it exists:** prioritize what the user is doing now over expensive secondary UI.

---

## 2. When to use / when not

| Use | Avoid |
|-----|--------|
| Search-as-you-type over large lists | Tiny forms with no cost |
| Tab switches that mount heavy panels | As a substitute for fixing O(n²) render |
| Keeping stale UI visible while refreshing | Hiding loading states that users need |

---

## 3. Working

```tsx
"use client";
import { useState, useTransition, useDeferredValue } from "react";

export function ListingSearch({ all }: { all: Listing[] }) {
  const [q, setQ] = useState("");
  const [isPending, startTransition] = useTransition();
  const deferredQ = useDeferredValue(q);
  const shown = all.filter((l) => l.title.includes(deferredQ));

  return (
    <>
      <input
        value={q}
        onChange={(e) => {
          const v = e.target.value;
          setQ(v);
          startTransition(() => {
            /* optional: also set transitional state */
          });
        }}
      />
      {isPending ? <p>Updating…</p> : null}
      <Results items={shown} />
    </>
  );
}
```

Still prefer **server filtering** for huge catalogs; concurrent UI helps the client island.

---

## 4. Rich — pitfalls

| Pitfall | Practice |
|---------|----------|
| Treating transition as cache | Pair with Query/RSC for truth |
| No pending affordance | Show subtle pending when useful |
| Deferred value confusion | Deferred trails urgent input by design |

**Test:** assert input updates immediately in interaction tests; results may lag.

---

## 5. Professional / CTO

Adopt when INP/jank shows up on real devices — not as default ceremony. Document patterns in `packages/ui` examples.

**ADR triggers:** mandating transitions for all navigations; concurrent features affecting UX contracts.

---

## Related

- [state-and-rerenders](state-and-rerenders.md) · [data-fetching-suspense](data-fetching-suspense.md) · [FE-08](../../course/03-frontend-react-next/FE-08-performance.md)

## Where in this repo

**P2** — [`../PRIORITY.md`](../PRIORITY.md).
