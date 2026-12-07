# Data fetching, Suspense & RSC

## What it is

In this stack, **default read path is Server Components / server loaders** talking to Hono (or BFF). Client fetching + cache (TanStack Query) is for interactive freshness. **Suspense** coordinates loading UI for async children; it is not a substitute for architecture.

## Problem it solves

Waterfalls, double fetching (server + client), and loading spinners with no ownership of the network boundary.

---

## 1. Dummy — 30-second picture

```mermaid
flowchart TB
  RSC[Server Component] -->|await| API[Hono /v1]
  RSC --> HTML[Stream / HTML]
  Client[Client widget] -->|Query| API
  Suspense[Suspense boundary] -.-> Client
```

**Why it exists:** first paint from the server; interactivity where needed.

---

## 2. When to use / when not

| Approach | Prefer | Avoid |
|----------|--------|-------|
| RSC `fetch` / server | SEO, first paint, secrets stay server | Highly chatty per-keystroke UX |
| TanStack Query | Client reuse, mutations, focus refetch | Duplicating the same RSC payload blindly |
| `useEffect` fetch | Rare legacy | Default for App Router pages |
| Suspense | Nested loading states | One giant boundary hiding all layout |

---

## 3. Working — blueprint habits

```tsx
// Server Component — default
export default async function ListingsPage() {
  const listings = await api.listings.list(); // contracts-typed
  return <ListingsTable data={listings} />;
}
```

```tsx
// Client — interactive search
"use client";
// useQuery({ queryKey: ["listings", q], queryFn: ... })
```

Contracts live in `packages/contracts`. See [FE-03](../../course/03-frontend-react-next/FE-03-data-fetching.md) · [FE-05](../../course/03-frontend-react-next/FE-05-rsc-client.md).

---

## 4. Rich — waterfalls & failures

| Failure | Fix |
|---------|-----|
| Sequential awaits in RSC | `Promise.all` when independent |
| Client refetch mirrors RSC | Pass initial data / dehydrate carefully |
| Suspense flash | Place boundaries around slow islands only |
| Auth on server fetch | Forward cookies/headers deliberately ([FE-10](../../course/03-frontend-react-next/FE-10-auth-ux-bff.md)) |

---

## 5. Professional / CTO

Data-fetch policy is a product performance decision. Standardize: **RSC for pages, Query for client islands**, shared Zod types. Measure LCP/TTFB.

**ADR triggers:** React Query vs server-only; GraphQL BFF vs Hono REST.

---

## Related

- [modern-lifecycle](modern-lifecycle.md) · [concurrent-transitions](concurrent-transitions.md) · [bff](../architecture-styles/bff.md)

## Where in this repo

**P1** — [`../PRIORITY.md`](../PRIORITY.md).
