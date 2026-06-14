## ADDED Requirements

### Requirement: Contact form fields
The system SHALL render a contact form with Full Name, Company, Email, Phone, and a Message textarea, each with a label and placeholder, as controlled inputs.

#### Scenario: Inputs are controlled
- **WHEN** the user types into any field
- **THEN** the field reflects the typed value via component state

#### Scenario: Message character counter
- **WHEN** the user types in the message textarea
- **THEN** a counter shows the current length against the 250-character limit

### Requirement: Form validation
The system SHALL validate required fields and email format before submission and SHALL prevent submission while invalid.

#### Scenario: Invalid submission blocked
- **WHEN** the user submits with a missing required field or malformed email
- **THEN** submission is blocked and an inline validation message is shown for the affected field

### Requirement: Lead delivery via Formspree
The system SHALL submit valid form data to a Formspree endpoint that delivers the enquiry to `Raymond.goh@actomate.ai`.

#### Scenario: Successful submission
- **WHEN** the user submits a valid form
- **THEN** the data is POSTed to the configured Formspree endpoint and a success state is shown

#### Scenario: Submission failure handled
- **WHEN** the Formspree request fails
- **THEN** an error state is shown and the entered data is preserved for retry

### Requirement: WhatsApp CTAs
The system SHALL provide a floating WhatsApp button (deeplink via `wa.me`) fixed to the viewport and an in-form "Message us on WhatsApp" link.

#### Scenario: Floating button opens WhatsApp
- **WHEN** the user clicks the floating WhatsApp button
- **THEN** a WhatsApp chat to the business number opens in a new tab

#### Scenario: In-form WhatsApp link present
- **WHEN** the contact form renders
- **THEN** it includes a visible "Message us on WhatsApp" link as an alternative to submitting the form
