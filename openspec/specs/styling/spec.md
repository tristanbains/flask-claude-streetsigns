# Flask Application Styling Specification

## Purpose

This specification defines the complete design system using concrete Tailwind utility classes. All components SHALL prioritize spaciousness, deep rounded corners, and a clean, neutral palette with Inter as the base font.

---

## Requirements

### Requirement: Base Font Family
The application SHALL use Inter as the default font family for all text elements.

#### Scenario: Font family application
- GIVEN any text element in the application
- WHEN the element is rendered
- THEN it MUST use the `font-sans` class
- AND `antialiased` class MUST be applied for font smoothing

---

### Requirement: Primary CTA Color
The application SHALL use gray-900 with white text for primary call-to-action buttons.

#### Scenario: Primary CTA button styling
- GIVEN a primary call-to-action button
- WHEN the button is styled
- THEN it MUST use classes: `bg-gray-900 text-white hover:bg-gray-700`

---

### Requirement: Primary Accent Color
The application SHALL use red-600 as the primary accent color for links, focus rings, and highlights.

#### Scenario: Link color
- GIVEN a clickable link element
- WHEN the link is styled
- THEN it MUST use `text-red-600` for text color
- AND it MUST use `hover:bg-red-700` for hover states where applicable

#### Scenario: Focus ring color
- GIVEN an interactive element with focus state
- WHEN the element receives focus
- THEN it MUST use `focus:ring-red-300` or `focus:ring-2 focus:ring-red-300`

---

### Requirement: Background and Canvas
The application SHALL use gray-50 as the default page background color.

#### Scenario: Page background
- GIVEN the main page body or canvas
- WHEN styling the background
- THEN it MUST use `bg-gray-50`

---

### Requirement: Card and Surface Color
The application SHALL use white background for all card and surface components.

#### Scenario: Card component background
- GIVEN a card or surface component
- WHEN styling the component
- THEN it MUST use `bg-white`

---

### Requirement: Text Color Hierarchy
The application SHALL use a consistent text color hierarchy for primary and secondary text.

#### Scenario: Primary text color
- GIVEN main body text or heading text
- WHEN styling text
- THEN it MUST use `text-gray-800`

#### Scenario: Secondary text color
- GIVEN subheadings, descriptors, or fine print
- WHEN styling text
- THEN it MUST use `text-gray-500`

---

### Requirement: Status Badge Colors
The application SHALL use specific color combinations for different status badges.

#### Scenario: Informational status
- GIVEN a general status or informational badge
- WHEN styling the badge
- THEN it MUST use `bg-blue-100 text-blue-700`

#### Scenario: Success status
- GIVEN a success or "Done" state badge
- WHEN styling the badge
- THEN it MUST use `bg-green-100 text-green-700`

#### Scenario: Warning status
- GIVEN a warning or "In Progress" state badge
- WHEN styling the badge
- THEN it MUST use `bg-amber-100 text-amber-700`

#### Scenario: New feature status
- GIVEN a new feature or promotional badge
- WHEN styling the badge
- THEN it MUST use `bg-pink-100 text-pink-700`

---

### Requirement: Typography Hierarchy - Hero Title
The application SHALL use extrabold, extra-large text with tight tracking for hero titles.

#### Scenario: H1 hero title styling
- GIVEN an H1 element used as a hero headline
- WHEN styling the heading
- THEN it MUST use classes: `text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-gray-900`

---

### Requirement: Typography Hierarchy - Section Heading
The application SHALL use bold, large text with tight tracking for major section titles.

#### Scenario: H2 section heading styling
- GIVEN an H2 element used as a section title
- WHEN styling the heading
- THEN it MUST use classes: `text-4xl md:text-5xl font-bold tracking-tight text-gray-900`

---

### Requirement: Typography Hierarchy - Component Title
The application SHALL use semibold, medium-large text for titles within cards or subsections.

#### Scenario: H3 component title styling
- GIVEN an H3 element used within a card or subsection
- WHEN styling the heading
- THEN it MUST use classes: `text-2xl font-semibold text-gray-800`

---

### Requirement: Typography Hierarchy - Minor Heading
The application SHALL use semibold, medium text for minor headings or feature titles.

#### Scenario: H4 minor heading styling
- GIVEN an H4 element used for minor headings
- WHEN styling the heading
- THEN it MUST use classes: `text-xl font-semibold text-gray-600`

---

### Requirement: Typography - Body Text
The application SHALL use relaxed line spacing for all body text to promote readability.

#### Scenario: Lead text styling
- GIVEN lead-in text beneath a headline
- WHEN styling the text
- THEN it MUST use classes: `text-xl text-gray-600 font-medium leading-relaxed`

#### Scenario: Standard paragraph styling
- GIVEN standard paragraph text
- WHEN styling the paragraph
- THEN it MUST use classes: `text-base text-gray-800 leading-relaxed mb-4`
- AND the `mb-4` class for vertical spacing is MANDATORY

#### Scenario: Metadata and small text
- GIVEN captions, dates, or supplementary text
- WHEN styling the text
- THEN it MUST use classes: `text-sm text-gray-500`

---

### Requirement: Container Width
The application SHALL use a consistent maximum width container for all main content.

#### Scenario: Global container
- GIVEN main content needs to be contained
- WHEN applying container classes
- THEN it MUST use: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`

---

### Requirement: Section Vertical Spacing
The application SHALL use large vertical padding between major sections.

#### Scenario: Major section padding
- GIVEN a major section (Hero, Features, Testimonials)
- WHEN applying vertical spacing
- THEN it MUST use: `py-24 md:py-32`

#### Scenario: Section gap between elements
- GIVEN vertical space is needed between major elements within a section
- WHEN applying margin
- THEN it MUST use: `mb-16 md:mb-24`

---

### Requirement: Component Internal Padding
The application SHALL use generous internal padding for cards and block-level components.

#### Scenario: Standard component padding
- GIVEN a card or block component
- WHEN applying internal padding
- THEN it MUST use: `p-8 lg:p-10`

---

### Requirement: Grid Layout Spacing
The application SHALL use consistent gaps between items in grid layouts.

#### Scenario: Grid gap spacing
- GIVEN a grid layout of items
- WHEN applying gap spacing
- THEN it MUST use: `gap-6 lg:gap-8`

---

### Requirement: Button Roundedness
All buttons SHALL use fully rounded (pill-shaped) corners.

#### Scenario: Button border radius
- GIVEN any button element
- WHEN styling the button
- THEN it MUST use `rounded-full` class
- AND this is MANDATORY for all buttons without exception

---

### Requirement: Block Element Roundedness
All major block elements SHALL use deep rounded corners.

#### Scenario: Card and block roundedness
- GIVEN a card, feature block, or major container element
- WHEN styling the element
- THEN it MUST use `rounded-2xl` or `rounded-3xl` class
- AND this is MANDATORY for all block-level elements

---

### Requirement: Primary CTA Button Style
The application SHALL style primary CTA buttons with specific classes for consistency.

#### Scenario: Large primary CTA button
- GIVEN a primary call-to-action button
- WHEN styling the button
- THEN it MUST use classes: `inline-flex items-center justify-center rounded-full transition duration-300 shadow-xl bg-gray-900 text-white font-semibold px-8 py-3.5 hover:bg-gray-700 focus:ring-4 focus:ring-gray-300`

---

### Requirement: Secondary Button Style
The application SHALL style secondary/link buttons with red accent focus rings.

#### Scenario: Secondary button styling
- GIVEN a secondary or link-style button
- WHEN styling the button
- THEN it MUST use classes: `inline-flex items-center rounded-full font-medium text-gray-700 px-4 py-2 hover:bg-gray-100 transition duration-150 focus:ring-2 focus:ring-red-300`

---

### Requirement: Card Component Style
The application SHALL style card components with consistent spacing, borders, and shadows.

#### Scenario: Default card styling
- GIVEN a card component
- WHEN styling the card
- THEN it MUST use classes: `bg-white p-8 rounded-3xl shadow-lg border border-gray-200 transition duration-300 ease-in-out`

---

### Requirement: Feature Icon Badge Style
The application SHALL style feature icons or badges with consistent background and text colors.

#### Scenario: Feature badge styling
- GIVEN a feature icon or badge element
- WHEN styling the badge
- THEN it MUST use classes: `inline-flex items-center justify-center p-2 rounded-lg bg-gray-100 text-gray-800 font-medium text-sm`

---

### Requirement: Transition Effects
All interactive elements SHALL use smooth transitions for hover and focus states.

#### Scenario: Standard transition application
- GIVEN an element with hover or focus states
- WHEN applying transitions
- THEN it MUST include: `transition duration-300 ease-in-out`

---

### Requirement: Shadow Application
The application SHALL use consistent shadow depths for different element types.

#### Scenario: General element shadows
- GIVEN a card or standard elevated element
- WHEN applying shadows
- THEN it MUST use `shadow-lg`

#### Scenario: CTA button shadows
- GIVEN a high-priority CTA button
- WHEN applying shadows
- THEN it MUST use `shadow-xl`

---

### Requirement: Overall Aesthetic Philosophy
The application SHALL maintain a light, airy design with generous whitespace emphasizing focus and professionalism.

#### Scenario: Whitespace application
- GIVEN any layout or component design
- WHEN arranging elements
- THEN generous whitespace MUST be maintained
- AND layouts MUST NOT appear cramped or cluttered

---

### Requirement: Typography Plugin Usage
The application SHALL use the Tailwind Typography plugin for formatted content when needed.

#### Scenario: Formatted prose content
- GIVEN long-form content or articles
- WHEN styling the content
- THEN the `prose` class MAY be used from @tailwindcss/typography
- AND it MUST be configured in tailwind.config.js

---

## Design System Enforcement

This specification is enforced through:
1. Code review against Tailwind utility class requirements
2. Visual inspection of rendered components
3. Consistent application across all templates and macros
4. OpenSpec workflow validation

All styling MUST use the classes specified in this document. Custom CSS is prohibited. JavaScript MUST NOT be used as the primary mechanism for style changes.
