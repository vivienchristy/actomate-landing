## Why

Actomate sells HRDC-claimable, in-house Microsoft Excel training but has no web presence to capture leads. We have a finished Figma design and need a production landing page whose primary job is converting visitors into qualified enquiries via a contact form and WhatsApp. The page must match the desktop design while degrading gracefully on smaller screens (no mobile mockup exists yet), so it cannot be a brittle, fixed-width replica.

## What Changes

- Scaffold a new Next.js (App Router, TypeScript, Tailwind v4) project as the landing site.
- Establish design foundations: color/typography/spacing tokens via Tailwind v4 `@theme` in `globals.css`, Domine + Urbanist fonts via `next/font`, SEO metadata, favicon, and a reusable `<Logo />` component.
- Build all marketing sections from the Figma: Navbar, Hero, Why Actomate, Curriculum, Industries, Testimonials, Footer.
- **Build with flow layout (flex/grid), not absolute positioning + fixed heights**, so sections reflow and stack gracefully below the 1280px desktop target. Desktop-first; graceful (not bespoke) mobile.
- Implement the contact form as a working lead-capture path: controlled inputs, validation, character counter, success/error states, submitting to a Formspree endpoint that delivers to `Raymond.goh@actomate.ai`.
- Add a floating WhatsApp CTA (deeplink to the business number) and a "message us on WhatsApp" link in the form.
- Apply accessibility baseline: associated form labels, alt text, semantic landmarks, visible focus states, correct link-vs-button usage.

## Capabilities

### New Capabilities
- `landing-page-foundation`: Project scaffold, design tokens (Tailwind v4 `@theme`), fonts, global styles, SEO metadata, favicon, reusable `<Logo />`, responsive strategy, and accessibility baseline.
- `marketing-sections`: The presentational content sections — Navbar, Hero, Why Actomate, Curriculum, Industries, Testimonials, Footer — rendered from design tokens with graceful responsive behavior.
- `lead-capture`: Contact form (validation, character counter, success/error states, Formspree submission to `Raymond.goh@actomate.ai`) and WhatsApp CTAs (floating button + in-form link).

### Modified Capabilities
<!-- None — greenfield project, no existing specs. -->

## Impact

- **New project files**: entire Next.js app (`src/app/`, `src/components/`, `public/`), `package.json`, Tailwind v4 + PostCSS config, `globals.css`.
- **Dependencies**: `next`, `react`, `tailwindcss` v4, `next/font` (Domine, Urbanist). No backend service — form delivery handled by Formspree (external, requires a free form ID).
- **External setup required from owner**: a Formspree form ID (delivering to `Raymond.goh@actomate.ai`) and, post-build, real image/icon assets (hero photo, HRDC badge, section icons).
- **Out of scope**: bespoke mobile-specific design, CMS, analytics/conversion tracking (can be a follow-up change).
