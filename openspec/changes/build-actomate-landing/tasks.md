## 1. Project setup & foundation

- [x] 1.1 Scaffold app: `npx create-next-app@latest actomate-landing --typescript --tailwind --app --src-dir --import-alias "@/*"` (confirm Tailwind v4)
- [x] 1.2 Load fonts in `src/app/layout.tsx` via `next/font/google` — Domine (700) → `--font-heading`, Urbanist (400/600/700) → `--font-body`; apply variables on `<html>`
- [x] 1.3 Define design tokens in `globals.css` using Tailwind v4 `@theme` — colors (n900, n600, n0, orange, teal, teal-bg, surface, border, placeholder), radii, spacing scale, and `font-heading`/`font-body` families
- [x] 1.4 Set global styles: `box-sizing`, smooth scroll, `overflow-x: hidden`, body→Urbanist, headings→Domine
- [x] 1.5 Add SEO metadata (title, description, Open Graph) and a favicon in `layout.tsx`
- [x] 1.6 Create reusable `<Logo />` component (5-square mark) and a shared card style helper
- [x] 1.7 Verify `npm run dev` loads a blank page at `localhost:3000` with no errors

## 2. Navbar + Hero (flow layout)

- [x] 2.1 Build `Navbar.tsx` — sticky top, `<Logo />` + brand text, nav links (Solutions emphasized), Contact button; centered with `max-w` + `mx-auto`
- [x] 2.2 Build `Hero.tsx` with flex/grid (NOT absolute) — badge row, H1, body, primary/secondary CTAs, photo placeholder, dark stats panel (4 stats, orange labels); overlays (stats over photo, dividers) use absolute only where needed
- [x] 2.3 Ensure Hero reflows/stacks below desktop width without overlap
- [x] 2.4 Wire Navbar + Hero into `page.tsx`; verify against Figma at 1280px

## 3. Why Actomate + Curriculum

- [x] 3.1 Build `WhyActomate.tsx` — header + three value cards (index, icon placeholder, title, body) using shared card style
- [x] 3.2 Build `Curriculum.tsx` header + topic chip cloud (featured chips teal, regular chips white) + footnote
- [x] 3.3 Add Curriculum level cards (Beginner/Intermediate/Advanced) with bullet lists + assessment note bar
- [x] 3.4 Ensure card rows wrap/stack on smaller widths; add to `page.tsx`; verify

## 4. Industries + Testimonials (flow layout)

- [x] 4.1 Build `Industries.tsx` — 8 industry cards (icon placeholder + label), wrapping grid, no horizontal page overflow
- [x] 4.2 Build `Testimonials.tsx` with flex/grid columns (NOT absolute fixed heights) — testimonial cards (avatar, name, role, quote); export real avatar photos from Figma into `public/testimonials/`
- [x] 4.3 Ensure testimonial columns stack gracefully below desktop; add to `page.tsx`; verify

## 5. Lead capture: contact form + WhatsApp

- [x] 5.1 Build `ContactForm.tsx` (`'use client'`) — controlled Name/Company/Email/Phone/Message fields, labels associated via `htmlFor`/`id`, placeholders, 250-char message counter
- [x] 5.2 Add client-side validation (required fields + email format) with inline error messages; block invalid submission
- [x] 5.3 Wire submission to Formspree endpoint (`https://formspree.io/f/<id>` → `Raymond.goh@actomate.ai`); keep form ID in a config constant/env placeholder
- [x] 5.4 Add success and error states; preserve entered data on failure
- [x] 5.5 Add in-form "Message us on WhatsApp" link
- [x] 5.6 Build `WhatsAppButton.tsx` — fixed floating button, `wa.me` deeplink, opens in new tab

## 6. Footer + final assembly

- [x] 6.1 Build `Footer.tsx` — closing heading, `<Logo />`, contact email + four country phones, copyright, social icons
- [x] 6.2 Assemble final `page.tsx` (Navbar, Hero, WhyActomate, Curriculum, Industries, Testimonials, ContactForm, Footer, WhatsAppButton)
- [x] 6.3 Accessibility pass — semantic landmarks, alt text, button/link correctness, visible focus states
- [x] 6.4 Responsive pass — verify desktop matches Figma and tablet/phone stack with no horizontal scroll

## 7. Assets & build verification

- [x] 7.1 Wire real assets already in `public/<section>/` (hero, why-actomate, curriculum, industries, testimonials) via `next/image` with correct dimensions; replace remaining placeholders
- [ ] 7.2 Provision real Formspree form ID and confirm a test submission reaches `Raymond.goh@actomate.ai` (OWNER ACTION: set `NEXT_PUBLIC_FORMSPREE_ID`)
- [x] 7.3 Run `npm run build` — confirm no TypeScript/build errors

## 8. Motion & full-viewport rhythm (cross-cutting)

- [x] 8.1 Install `motion`; build reusable `<Reveal>` wrapper (`whileInView` fade/slide-in, stagger support, respects `prefers-reduced-motion`)
- [x] 8.2 Update `Hero.tsx` to `min-h-[calc(100svh-72px)]`; verify stats panel stays above the fold
- [x] 8.3 Apply `min-h-screen` (svh) rhythm to each content section; keep Footer at natural height
- [x] 8.4 Wrap section content with `<Reveal>` for on-appear animation (stagger card groups)
- [x] 8.5 Verify smooth in-page scrolling for navbar/CTA anchor links and that reveals fire once per section

> Note: copy for each section is pulled verbatim from Figma (node `4-129`) at build time — the build-plan markdown is a fallback, not the source of truth.

## 9. Motion polish

- [x] 9.1 Build reusable `<Marquee>` (horizontal/vertical, reverse, duplicated track for seamless loop, pause-on-hover, `prefers-reduced-motion` disables loop) + keyframes in `globals.css`
- [x] 9.2 Add hover lift + shadow/glow intensify to Why Actomate cards
- [x] 9.3 Convert Industries to a single-row horizontal infinite marquee
- [x] 9.4 Convert Testimonials to vertical infinite marquees, two columns opposite directions, fixed-height masked viewport with gradient fades
