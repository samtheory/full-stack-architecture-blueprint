# SEC-06 — XSS / CSRF in React / Next

| Field | Value |
|-------|--------|
| Category | 07-security |
| Status | `complete` |
| Stack | React escaping · CSP · SameSite · BFF · HttpOnly cookies |
| Prereqs | [SEC-04](SEC-04-owasp-hono-next.md) · [FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md) · [SEC-02](SEC-02-authn-authz.md) |
| Related Docs | [FE-09 a11y](../03-frontend-react-next/FE-09-a11y-i18n.md) · [security-observability](../../tech-space/security-observability.md) |

## Learning outcomes

- Separate **XSS** (attacker script in victim browser) from **CSRF** (victim browser sends auth’d request).
- Rely on React’s default escaping; treat `dangerouslySetInnerHTML` as a controlled hazard.
- Prefer **same-origin BFF mutations + SameSite cookies** over ad-hoc CSRF tokens when the blueprint fits.
- Know mobile/SPA bearer differences vs cookie CSRF.

---

## 1. Dummy

```mermaid
flowchart TB
  XSS[XSS: inject script into page] --> Steal[Steal session / act as user]
  CSRF[CSRF: forge request from other site] --> Cookie[Browser attaches cookie]
```

**Why it exists:** marketplace UGC (descriptions, messages) and cookie sessions are classic targets.

---

## 2. When to use / when not

| Control | Prefer when | Weak / wrong when |
|---------|-------------|-------------------|
| React text nodes | Default UI | Markdown/HTML without sanitizer |
| CSP | Defense in depth | Only CSP, no output encoding |
| SameSite + BFF POST | First-party Next | Cross-site cookie API without CSRF plan |
| Bearer token (no cookie) | Capacitor / SPA | Token in `localStorage` + XSS |

---

## 3. Working

### XSS checklist

```text
✅ Render user content as text / sanitized markdown
❌ dangerouslySetInnerHTML with raw seller HTML
✅ CSP where feasible; avoid inline script soup
```

### CSRF checklist (cookie session)

```text
✅ Mutations via same-origin Next BFF or CSRF token
✅ SameSite=Lax/Strict on session cookie
✅ Don’t use GET for state changes
```

### Worst vs best

```text
❌ JWT in localStorage + rich HTML profiles
✅ HttpOnly session or short bearer + escaped UI + BFF mutations
```

---

## 4. Rich

| Failure | Fix |
|---------|-----|
| Stored XSS in listing body | Sanitize on write or render; CSP |
| CSRF on cookie API | Same-origin BFF or double-submit / CSRF header |
| Open redirects after login | Allowlist return URLs ([FE-10](../03-frontend-react-next/FE-10-auth-ux-bff.md)) |

---

## 5. Professional / CTO

XSS/CSRF are **product UX constraints**, not only security tickets. Budget review for any HTML pipeline. Capacitor auth ADR must state storage + XSS story ([FE-13](../03-frontend-react-next/FE-13-capacitor-mobile.md)).

**ADR triggers:** enabling raw HTML in listings; changing cookie vs bearer.

---

## Exercises

1. **Dummy:** One XSS and one CSRF example for marketplace.
2. **Working:** Pick cookie+BFF or bearer for web vs Capacitor.
3. **CTO memo:** Why “React is XSS-safe” is incomplete.

## Related

- [SEC-05 SQL injection](SEC-05-sql-injection.md) · [SEC-07 Supply chain](SEC-07-supply-chain-deps.md) · [FE-10 BFF](../03-frontend-react-next/FE-10-auth-ux-bff.md)
