## ADDED Requirements

### Requirement: Project scaffold
The system SHALL be a Next.js application using the App Router, TypeScript, the `src/` directory, and the `@/*` import alias.

#### Scenario: Development server runs cleanly
- **WHEN** the developer runs `npm run dev` after scaffolding
- **THEN** the app serves at `localhost:3000` with no build or runtime errors

#### Scenario: Production build succeeds
- **WHEN** the developer runs `npm run build`
- **THEN** the build completes with no TypeScript or compilation errors

### Requirement: Design tokens via Tailwind v4
The system SHALL define all design tokens (colors, fonts, spacing/radius) in `globals.css` using Tailwind v4 `@theme`, exposing them as Tailwind utilities.

#### Scenario: Color tokens available as utilities
- **WHEN** a component uses a token-based class such as the primary text color (`#18191b`) or teal (`#1aa9c4`)
- **THEN** the rendered element shows the exact token color from the design system

#### Scenario: Token values match the design system
- **WHEN** tokens are defined
- **THEN** they include the documented colors (n900 `#18191b`, n600 `#72737e`, n0 `#ffffff`, orange `#f48931`, teal `#1aa9c4`, teal-bg `rgba(165,220,214,0.32)`, surface `#f4f6f8`, border `#ececec`, placeholder `#aeb2be`), radii, and spacing scale

### Requirement: Typography
The system SHALL load Domine (700) as the heading font and Urbanist (400/600/700) as the body font via `next/font/google`, wired to the token system.

#### Scenario: Headings use Domine
- **WHEN** an `h1`/`h2`/`h3` renders
- **THEN** it uses the Domine font family

#### Scenario: Body uses Urbanist
- **WHEN** non-heading text renders
- **THEN** it uses the Urbanist font family with no font-swap layout shift

### Requirement: SEO metadata and favicon
The system SHALL define page metadata (title, description, Open Graph tags) and a favicon.

#### Scenario: Metadata present in document head
- **WHEN** the page is served
- **THEN** the document head contains a descriptive title, meta description, and Open Graph tags for Actomate Excel training

### Requirement: Reusable Logo component
The system SHALL provide a single reusable `<Logo />` component (the 5-square Actomate mark) used by both the Navbar and the Footer.

#### Scenario: Logo reused without duplication
- **WHEN** the Navbar and Footer render their logo
- **THEN** both use the same `<Logo />` component rather than independently hand-coded markup

### Requirement: Responsive flow layout
The system SHALL be built with flow layout (flex/grid) and SHALL render without broken layout or horizontal overflow across desktop, tablet, and phone widths. Desktop (1280px+) SHALL match the Figma design.

#### Scenario: Desktop matches design
- **WHEN** the page is viewed at 1280px or wider
- **THEN** sections match the Figma layout

#### Scenario: Smaller screens stack gracefully
- **WHEN** the page is viewed at tablet or phone widths
- **THEN** multi-column rows stack vertically, padding reduces, and there is no horizontal scroll or clipped content

### Requirement: Accessibility baseline
The system SHALL use semantic landmarks, associate form labels with inputs, provide alt text for images, use buttons/links semantically, and show visible focus states.

#### Scenario: Keyboard focus is visible
- **WHEN** a user tabs through interactive elements
- **THEN** each focused element shows a visible focus indicator

#### Scenario: Inputs are labeled
- **WHEN** assistive technology inspects a form field
- **THEN** the field has an associated label
