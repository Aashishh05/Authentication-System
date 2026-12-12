# Product Truth — MERN Authentication System

## Platform
Web (React 18 + Vite + Tailwind CSS v4, Express 5 + TypeScript)

## Primary User
Developers integrating authentication into their applications — engineers who need a production-ready, customizable auth foundation they can extend, not a SaaS they configure.

## Product Purpose
A customizable authentication foundation with JWT + refresh token rotation, Google OAuth 2.0, and role-based access control (user/moderator/admin). Clean separation between auth architecture and application code so teams can adopt the patterns without inheriting opinionated product decisions.

## Positioning
Extensible base, not a turnkey product. The auth architecture (dual-token rotation, reuse detection, httpOnly cookies, RBAC middleware) is the product; the visual layer (Dark Mint Spotlight) is a demonstration of the design system that ships with it. Developers fork, extend, and replace the UI — the auth primitives stay.

## Constraints (Durable)
- **Stack**: MERN — React 18, Vite, Express 5, MongoDB/Mongoose 9, TypeScript strict mode
- **Design system**: Dark Mint Spotlight tokens (accent `#1FD1A5`, bg `#050A09`, hairline borders, glassmorphism, Geist/Geist Mono) — preserve as the established visual identity
- **Auth architecture**: Non-negotiable patterns — 15-min access tokens (memory only), 7-day refresh tokens (httpOnly + SameSite=Lax cookies, SHA-256 hashed in DB), token rotation on refresh, reuse detection → full revocation, generic error messages (no email enumeration)
- **Security**: bcryptjs 12 rounds, Helmet headers, Express rate limiters (auth/login/forgot-password), Zod validation server-side
- **RBAC**: Roles enforced server-side via middleware; client wrappers are UX only, never trusted
- **Accessibility**: WCAG 2.2 AA required — contrast, focus management, keyboard navigation, screen reader support

## Brand Commitments
- **No external brand assets**: No logo, name, voice, or identity constraints beyond what's in the codebase
- **Dark Mint is the brand**: The mint green accent (`#1FD1A5`) on deep charcoal (`#050A09`) with glassmorphism and hairline borders *is* the visual identity. No separate brand system exists.
- **Tone**: Technical, precise, developer-first — copy should read like good documentation

## Evidence
- Working dual-token flow verified via curl: register → login (accessToken + httpOnly refresh cookie) → refresh (rotates both) → logout (invalidates refresh token) → refresh after logout (validation error)
- RBAC verified: `/api/admin/users` returns 403 for `user` role
- Client + server TypeScript strict: zero errors (`npx tsc --noEmit`)
- Lint clean: oxlint passes on both client and server
- Builds produce `client/dist/` and `server/dist/`
- MongoDB running locally (PID 6580)

## Principles
1. **Auth architecture is the product** — UI serves the primitives, not the reverse
2. **Security by default** — generic errors, httpOnly cookies, token rotation, reuse detection, rate limiting
3. **Developer ergonomics** — TypeScript strict, clean separation, minimal boilerplate to extend
4. **Design system as demonstration** — Dark Mint Spotlight shows what the token system can do; developers replace it
5. **WCAG 2.2 AA is the floor** — every interactive surface meets contrast, focus, keyboard, and screen reader requirements

## Accessibility Requirements
- WCAG 2.2 Level AA compliance mandatory
- Color contrast ratios ≥ 4.5:1 (normal text), ≥ 3:1 (large text, UI components)
- Visible focus indicators on all interactive elements
- Full keyboard navigation (Tab, Shift+Tab, Enter, Space, Escape)
- Semantic HTML + ARIA where native semantics insufficient
- Screen reader announcements for dynamic state (toasts, loading, errors)
- Reduced motion respected (`prefers-reduced-motion: reduce`)