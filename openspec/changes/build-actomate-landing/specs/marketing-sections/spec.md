## ADDED Requirements

### Requirement: Navbar
The system SHALL render a sticky top navigation bar containing the logo, navigation links (About, Solutions, Our Team, Blog), and a Contact button.

#### Scenario: Navbar stays on scroll
- **WHEN** the user scrolls the page
- **THEN** the navbar remains fixed to the top above other content

#### Scenario: Active link emphasis
- **WHEN** the navbar renders
- **THEN** the "Solutions" link is emphasized (bold, primary color) and the others are muted

### Requirement: Hero
The system SHALL render a hero section with an HRDC badge row, the H1 "Microsoft Excel Training Courses", supporting body copy, primary and secondary CTAs, a photo area, and a dark stats panel.

#### Scenario: Stats panel content
- **WHEN** the hero renders
- **THEN** the stats panel shows four stats (50+ Companies trained, HRDC Claimable in Malaysia, 500+ Professionals upskilled, 100% In-house at your office) with orange labels on a dark background

#### Scenario: Hero reflows on small screens
- **WHEN** the hero is viewed below desktop width
- **THEN** the content and media stack without overlap or clipping

### Requirement: Why Actomate section
The system SHALL render a "Why actomate" section with heading, subtext, and three value cards (Real practitioners as instructors, In-house at your office, HRDC claimable).

#### Scenario: Three cards render
- **WHEN** the section renders
- **THEN** three cards appear, each with an index label, icon, title, and body, using the shared card style

### Requirement: Curriculum section
The system SHALL render a curriculum section with a topic chip cloud (featured chips styled teal, regular chips white), three level cards (Beginner/Intermediate/Advanced) with bullet lists, and an assessment note bar.

#### Scenario: Chip styling distinguishes featured topics
- **WHEN** the chip cloud renders
- **THEN** featured topics (VLOOKUP & XLOOKUP, PivotTables, PivotCharts, Macros & VBA, Power Query) are teal and the remaining topics are white

#### Scenario: Level cards show curricula
- **WHEN** the level cards render
- **THEN** each level card shows its label, title, and its bullet list of topics

### Requirement: Industries section
The system SHALL render an industry-coverage section with eight industry cards (Accounting & finance, Human resources, Operations & logistics, Sales & marketing, Healthcare, insurance, Engineering, Property/construction, Education).

#### Scenario: Industry cards render
- **WHEN** the section renders
- **THEN** the industry cards appear with icon and label and do not cause horizontal page overflow

#### Scenario: Industry cards loop continuously
- **WHEN** the section is in view and motion is allowed
- **THEN** the cards form a single row that scrolls horizontally in a seamless infinite loop, pausing on hover
- **AND WHEN** the user prefers reduced motion, the loop is disabled

### Requirement: Testimonials section
The system SHALL render a testimonials section with a heading and a set of testimonial cards (name, role, quote) drawn from the provided client list.

#### Scenario: Testimonial cards render
- **WHEN** the section renders
- **THEN** testimonial cards display the client name, role, and quote text

#### Scenario: Testimonials reflow on small screens
- **WHEN** the section is viewed below desktop width
- **THEN** the testimonial columns stack without clipping or horizontal scroll

#### Scenario: Testimonials loop continuously
- **WHEN** the section is in view and motion is allowed
- **THEN** the two columns scroll vertically in a seamless infinite loop, moving in opposite directions, within a masked viewport with gradient fades top and bottom, pausing on hover
- **AND WHEN** the user prefers reduced motion, the loop is disabled

### Requirement: Card hover feedback
Interactive content cards (Why Actomate) SHALL provide a visible hover state.

#### Scenario: Card lifts on hover
- **WHEN** a pointer hovers a Why Actomate card
- **THEN** the card visibly lifts with an intensified shadow/glow

### Requirement: Footer
The system SHALL render a dark footer with a closing heading, the logo, contact details (email and four country phone numbers), copyright, and social icons.

#### Scenario: Contact details present
- **WHEN** the footer renders
- **THEN** it shows the enquiry email and the Malaysia, Singapore, Indonesia, and Cambodia phone numbers
