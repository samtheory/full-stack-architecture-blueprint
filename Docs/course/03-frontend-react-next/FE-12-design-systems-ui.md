# FE-12 — Design systems / `packages/ui`

| Field | Value |
|-------|--------|
| Category | 03-frontend-react-next |
| Status | `complete` |
| Stack | Shared UI package · tokens · client components · Next + Capacitor |
| Prereqs | [FE-07](FE-07-fsd-feature-folders.md) · [FE-05](FE-05-rsc-client.md) · [FE-11](FE-11-cto-spa-next-mobile.md) |
| Related Docs | [`../../tech-space/frontend-architecture.md`](../../tech-space/frontend-architecture.md) · [`../../tech-space/mobile-architecture.md`](../../tech-space/mobile-architecture.md) |

## Learning outcomes

- Treat `packages/ui` as the **shared visual language**, not a dumping ground for features.
- Prefer **tokens + primitives** over page-level components in the package.
- Keep shared UI **client-safe** for Capacitor / non-RSC consumers.
- Know when a component belongs in app feature folders vs the design system.

---

## 1. Dummy

A design system is **reusable UI primitives + rules** so web and mobile shells look like one product.

```mermaid
flowchart TB
  Tokens[Tokens: color spacing type] --> Primitives[Button Input Modal]
  Primitives --> Web[apps/web features]
  Primitives --> Mobile[Capacitor shell]
```

**Why it exists:** without it, every screen invents its own button.

---

## 2. When to use / when not

| Put in `packages/ui` | Keep in app / feature |
|----------------------|------------------------|
| Button, Input, Dialog, Toast | ListingCard with marketplace domain |
| Layout primitives (Stack, Text) | Checkout wizard steps |
| A11y-baked controls | Route-specific marketing sections |

---

## 3. Working

### Package rules (blueprint)

```text
✅ Presentational, typed props, no Hono / DB imports
✅ Client-safe (no RSC-only APIs) for shared use
❌ Feature data fetching inside ui package
❌ Domain types leaking from contracts into every atom
```

### Ownership sketch

| Layer | Owns |
|-------|------|
| `packages/ui` | Look & feel primitives |
| `apps/web` features | Composition + data |
| `packages/contracts` | API shapes (not CSS) |

### Worst vs best

```text
❌ Copy-paste Button across pages with divergent a11y
✅ One Button; features compose; tokens drive theme
```

---

## 4. Rich

| Concern | Practice |
|---------|----------|
| Versioning | Semver in monorepo; breaking prop changes = major |
| Theming | CSS variables / tokens — avoid hard-coded one-offs |
| Testing | Visual + a11y smoke on primitives ([FE-09](FE-09-a11y-i18n.md)) |
| Bundle | Tree-shake; avoid mega barrel that pulls all icons |

---

## 5. Professional / CTO

Design systems pay off after **≥2 surfaces** (web + mobile, or many teams). Year-1: thin `packages/ui` beats a full Storybook org. Invest when inconsistency costs support/brand, not for fashion.

**ADR triggers:** adopting an external kit (Radix/shadcn) as base; separating brand package.

---

## Exercises

1. **Dummy:** Name 3 components that belong in `packages/ui` vs feature folders.
2. **Working:** Propose folder layout for tokens + Button + Input.
3. **CTO memo:** When you’d delay Storybook for this monorepo.

## Related

- [FE-13 Capacitor](FE-13-capacitor-mobile.md) · [FE-07 FSD](FE-07-fsd-feature-folders.md) · [frontend-architecture](../../tech-space/frontend-architecture.md)
