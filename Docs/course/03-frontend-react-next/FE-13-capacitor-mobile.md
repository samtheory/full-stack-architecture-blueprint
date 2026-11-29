# FE-13 — Capacitor mobile overview

| Field | Value |
|-------|--------|
| Category | 03-frontend-react-next |
| Status | `complete` |
| Stack | Capacitor · React web assets · same Hono API · plugin adapters |
| Prereqs | [FE-11](FE-11-cto-spa-next-mobile.md) · [FE-12](FE-12-design-systems-ui.md) · [FE-10](FE-10-auth-ux-bff.md) |
| Related Docs | [`../../tech-space/mobile-architecture.md`](../../tech-space/mobile-architecture.md) · [frontend-architecture](../../tech-space/frontend-architecture.md) |

## Learning outcomes

- Explain Capacitor as a **native shell around web UI**, not a second backend.
- Reuse contracts + client UI; isolate plugins behind adapters.
- Know auth/storage pitfalls vs browser.
- Decide when Capacitor is enough vs native Swift/Kotlin.

---

## 1. Dummy

```mermaid
flowchart LR
  Cap[Capacitor shell] --> WebView[React web assets]
  WebView -->|HTTPS| API[Hono /v1]
  Cap --> Plugins[Camera SecureStorage]
```

**Why it exists:** one API + two clients without rewriting domain logic.

---

## 2. When to use / when not

| Prefer Capacitor | Prefer native / skip mobile |
|------------------|-----------------------------|
| Portfolio + shared React | Heavy native UI kits |
| Same marketplace flows on device | Phase-1 vertical slice (web+API first) |
| Plugin needs (camera, push) modest | Offline-first complex sync |

---

## 3. Working

### Architecture rules

```text
✅ Call same Hono API; shared Zod contracts
✅ packages/ui client components only in shell
✅ Capacitor plugins behind thin adapters
❌ Fork business rules into mobile-only copy
❌ Treat localStorage as secure storage
```

### Auth note

Cookie/BFF patterns that work on web may need **token + secure storage** on device. Document the difference in an ADR when you ship mobile auth.

### Worst vs best

```text
❌ Duplicate listing fetch logic in a “mobile API layer”
✅ Same application/contracts; adapters for platform I/O
```

---

## 4. Rich

| Topic | Practice |
|-------|----------|
| Build | Web asset build → Capacitor sync → native project |
| Deep links | Align with Next routes carefully; test on device |
| Permissions | Camera/notifications — platform UX + failure paths |
| CI | Don’t block learning path on perfect native CI day-1 |

### Needs verification (from tech-space)

- Capacitor + monorepo ESM package consumption
- Auth cookie vs token behavior on device

---

## 5. Professional / CTO

Mobile is a **distribution channel**, not a reason to split the modular monolith. Ship web slice first; add Capacitor when product needs store presence. Cost: app review, plugin drift, auth divergence.

**ADR triggers:** Capacitor app added to monorepo; auth strategy for mobile vs BFF cookies.

---

## Exercises

1. **Dummy:** One sentence — what Capacitor reuses vs what is native-only.
2. **Working:** List 3 adapters you’d wrap (storage, camera, haptics).
3. **CTO memo:** Web-first vs mobile-parallel for a 3-eng marketplace.

## Related

- [FE-12 Design systems](FE-12-design-systems-ui.md) · [mobile-architecture](../../tech-space/mobile-architecture.md) · [FE-11 CTO clients](FE-11-cto-spa-next-mobile.md)
