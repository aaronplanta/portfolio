# Application Developer Portfolio Implementation Plan

> **For agentic workers:** Implement inline using the executing-plans guidance. Track completed tasks below.

**Goal:** Deliver a polished, responsive portfolio and complete editable source.

**Architecture:** Next.js App Router server page, typed mock data, isolated client navigation/contact components, local SVG artwork and fonts. Contact uses validated email drafts without a backend.

**Tech Stack:** Next.js 16, React 19, TypeScript strict mode, Tailwind CSS 4, Lucide icons.

**Spec:** `docs/superpowers/specs/2026-10-26-portfolio-design.md`

## Global Constraints

- Include all four requested sections and live/source project links.
- Use a typed project interface, mapped mock array, and strictly typed React form state.
- Local source deliverable; editable sample identity and contact address.
- Preserve keyboard usability, responsive layout, semantic markup, and reduced motion.

## Review Focus

- Whitespace-only required fields must produce accessible errors.
- Unicode and reserved characters must survive the email handoff.
- Mobile menu must close on selection and Escape.
- At 320px wide and 200% text zoom, content must remain usable.
- Email handoff must not imply message delivery or erase entered text.

## Tasks

- [x] Scaffold dependencies, configuration, and typed interfaces. Write failing contact validation/encoding tests, run them, implement helpers, and rerun `npm test`.
- [x] Build `src/app/page.tsx`, layout/global theme, navigation, project data/artwork, and contact form. Verify requirements against the design.
- [x] Run `npm run typecheck`, `npm test`, and `npm run build`. Check desktop/mobile rendering, form interaction, and accessibility in a local browser. Document customization and verification in README.

## Execution notes

- Working in the provided empty checkout keeps the requested source directly accessible. No existing product changes need isolation.
- Tests focus on form validation and encoding; presentational markup is checked with browser QA rather than implementation-mirroring unit tests.
- Independent review found malformed email punctuation/domain labels accepted by the initial validator. Added regression cases, observed failure, tightened the pattern, and verified all five tests pass.
- Browser QA found decorative line-number contrast below 4.5:1 and text-resize overflow at 320px. Raised line-number contrast, allowed narrow content to wrap, and removed grid/flex minimum-content constraints. Automated desktop/mobile axe checks and 200% text-resize checks now pass.
- Final production build succeeds with Next.js 16.4.3 and React 19.3.1; TypeScript strict checks pass. Browser checks pass at five viewport widths, with menu/form interactions, 200% zoom/text resize, and no runtime errors. Desktop/mobile screenshots visually inspected.
