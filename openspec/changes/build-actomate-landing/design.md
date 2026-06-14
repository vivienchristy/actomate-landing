## Context

Greenfield marketing site for Actomate's Excel training. A complete Figma desktop design exists ([reference](https://www.figma.com/design/RQ3D0T98E64td2fXd3PNWW/Untitled?node-id=4-129)) with a detailed token system (colors, Domine/Urbanist type scale, spacing, a reusable card style). There is no mobile mockup. The original build plan replicated the design with absolute positioning, fixed pixel heights, and `min-w-[1280px]`, which would not be responsive and would be fragile under font-load/content changes. This design adapts that plan into a flow-layout, responsive-by-default build with a working lead-capture path.

## Goals / Non-Goals

**Goals:**
- Pixel-faithful to the Figma at the 1280px+ desktop target.
- Built on flow layout (flex/grid) so sections reflow and stack gracefully below desktop with no broken layouts.
- A working contact form that delivers leads to `Raymond.goh@actomate.ai`, plus WhatsApp CTAs.
- Accessible and SEO-ready foundation (metadata, semantic landmarks, labeled inputs, focus states).
- Incremental, step-by-step build (one section group at a time, verify, continue).

**Non-Goals:**
- Bespoke mobile-specific layouts/interactions (deferred until a mobile mockup exists).
- CMS / dynamic content — all copy and data are hardcoded.
- Analytics/conversion tracking, A/B testing.
- Backend API — form delivery is outsourced to Formspree.

## Decisions

### 1. Next.js App Router + TypeScript + Tailwind v4
Use `create-next-app@latest` defaults. **Tailwind v4** ships by default and defines theme tokens in `globals.css` via `@theme`, not `tailwind.config.ts`.
- *Why over v3*: avoids fighting the scaffold/downgrade; v4 is the current default and future-proof.
- *Implication*: the original plan's `tailwind.config.ts` token block is reauthored as a `@theme` block. Same tokens, different location.

### 2. Flow layout, not absolute positioning (desktop-first, graceful mobile)
Author every section with flex/grid and intrinsic sizing. Constrain content with `max-w` + `mx-auto` rather than fixed widths. Reserve absolute positioning only for true overlays (stats panel over hero photo, gradient fades, floating WhatsApp button, decorative blurs).
- *Why*: the page reflows for free on tablet/phone; immune to font-swap/content overflow; later mobile polish is additive (`md:` tweaks) rather than a rewrite.
- *Trade-off*: a few sections (Hero, Testimonials) diverge from the plan's absolute coordinates; acceptable since the visual result at desktop is equivalent.
- *Default responsive behavior*: multi-column rows (cards, stats, form rows, testimonial columns) collapse to single/stacked columns at smaller widths; horizontal padding shrinks.

### 3. Lead capture via Formspree
The form POSTs to a Formspree endpoint (`https://formspree.io/f/<id>`) delivering to `Raymond.goh@actomate.ai`. Client component with controlled inputs, inline validation, a 250-char message counter, and success/error UI states.
- *Why over Resend/API route*: no backend, no API keys in code, no domain verification; fastest reliable path to an inbox.
- *Trade-off*: dependency on an external free service and a form ID the owner must provision (kept as an env var / placeholder constant).

### 4. Fonts via `next/font/google`
Domine (700) → `--font-heading`; Urbanist (400/600/700) → `--font-body`. Self-hosted by Next at build, wired to Tailwind theme so `font-heading`/`font-body` utilities work.
- *Why*: no layout shift, no external font request, integrates with the token system.

### 5. Reusable primitives + assets-as-placeholders
Extract a `<Logo />` (the 5-square mark, used in Navbar + Footer) and a shared card style (Tailwind utility set or small `<Card>` wrapper). All images start as styled placeholder divs; swap to `next/image` with real assets at the end.
- *Why*: avoids duplicated hand-specced markup drifting out of sync; `next/image` gives lazy-loading + CLS protection for the hero photo.

### 6. Full-viewport section rhythm (`min-h`, not fixed `h`)
Each top-level section fills the viewport using `min-h-screen` with small-viewport units (`svh`/`dvh`), NOT a fixed `h-screen`. The Hero fills the space below the sticky 72px navbar via `min-h-[calc(100svh-72px)]`. The Footer keeps its natural height (not forced full-screen).
- *Why min-h over fixed h*: content-heavy sections (Curriculum, ContactForm) exceed a single viewport on shorter screens; `min-h` gives the "one section per screen" feel without clipping or trapping inner scroll.
- *Why svh/dvh*: avoids the mobile address-bar jump that `vh` causes.
- *Alternative rejected*: CSS scroll-snap / fullpage. It fights variable-height content (snap-mandatory traps scroll on tall sections like Curriculum).

### 7. Scroll-driven reveal animations via `motion`
Add on-appear animations (fade/slide-in, with stagger for card groups) using the `motion` library through a single reusable `<Reveal>` wrapper that uses `whileInView`. In-page navigation uses smooth scrolling (CSS `scroll-behavior: smooth`, already set). This is "Option B" (reveal + smooth scroll), chosen over scroll-snap.
- *Why a single `<Reveal>` wrapper*: consistent motion across sections, easy stagger, one place to tune timing.
- *Accessibility*: respect `prefers-reduced-motion` — animations reduce to instant/opacity-only.
- *Trade-off*: one client-side dependency; reveal wrappers are `'use client'` while section content stays server-rendered where possible.

### 8. Figma as the source of truth for copy & assets
Pull exact text, sizing, and real assets directly from the Figma file (node `4-129`) per section via the Figma MCP, rather than relying on the build-plan markdown (which omitted some copy, e.g. Hero CTA labels). Real assets now live under `public/<section>/`; testimonial avatars (real photos exist in Figma) are exported during the Testimonials build.
- *Why*: the markdown plan drifted from the design; Figma is authoritative.

### 9. Looping marquees + card hover (motion polish)
A reusable `<Marquee>` component drives continuous looping in two sections: Industries scrolls horizontally (single row, all cards), Testimonials scrolls vertically with the two columns moving in opposite directions inside a fixed-height masked viewport with gradient fades (restoring the Figma fade treatment). Why Actomate cards get a CSS hover lift + shadow/glow intensify.
- *Implementation*: CSS keyframes (`translateX/Y` to −50%) over a duplicated track for a seamless loop; no JS animation loop needed.
- *Accessibility*: duplicated (clone) items are `aria-hidden`; loops freeze under `prefers-reduced-motion` and fall back to normal scroll; marquees pause on hover so content is readable.
- *Trade-off*: Industries changes from a wrapping grid to a single looping row; Testimonials reintroduces a fixed-height (but contained) viewport for the vertical loop.

## Risks / Trade-offs

- **No mobile design → guessed breakpoints** → Mitigation: keep mobile behavior to mechanical stacking + padding reduction; don't invent bespoke mobile UI. Revisit when a mockup exists.
- **Formspree free-tier limits / spam** → Mitigation: enable Formspree's built-in spam filter; form ID is configurable so it can be swapped for a paid plan or self-hosted endpoint later.
- **Tailwind v4 token authoring is less familiar than v3 config** → Mitigation: document the `@theme` token block once in the foundation spec/tasks so it's copy-paste reliable.
- **Absolute→flow divergence from Figma coordinates** → Mitigation: verify each section visually against the Figma screenshot at 1280px before moving on.
- **Real assets unavailable until end** → Mitigation: placeholders carry correct dimensions so swapping in assets causes no layout shift.

## Open Questions

- Formspree form ID is not yet provisioned — build against a placeholder constant; owner supplies before launch.
- Most assets are now in `public/<section>/`; testimonial avatars (real photos) still to be exported from Figma during the Testimonials build.
