# W1 · S06 — Dependency Inversion (DIP)

| Field | Value |
|-------|--------|
| Week | 1 — Foundations |
| Band | P0 |
| Knowledge page | [05-D.md](../../solid/05-D.md) |
| Time | 20–25 min |
| Prev | [S05](S05-isp.md) |
| Next | [S07-di.md](S07-di.md) |

## Goal

High-level policy (**use cases**) owns the abstractions; infrastructure implements them. Dependencies point **inward**.

## 1. Read

`05-D.md` — Dummy (arrows toward domain), worst import of `pg` into use case, best port owned by application/domain.

## 2. Recap

```text
❌ use case → imports → postgres driver
✅ use case → depends on → port ← implemented by → adapter
```

## 3. Exercise

For `placeOrder`, list three concrete things that must **not** be imported by the use case (e.g. Stripe SDK, `pg`, Hono `Context`). Name the ports you’d own instead.

## 4. CTO question

DIP without a second implementation — still worth a port for testing? When yes / when no? (Tie to “when SOLID hurts” later.)

## 5. Done when

- [ ] You can draw dependency arrows for this monorepo  
- [ ] You know who owns the port interface  
- [ ] Progress: SOLID letters S–D complete  

## Next

[S07 — DI](S07-di.md) — how DIP shows up at runtime
