# SVG Generation Specification Changes

## ADDED Requirements

### Requirement: Dynamic SVG Width Calculation
The application SHALL calculate SVG viewBox width dynamically based on text content length.

#### Scenario: Width calculation for short text
- GIVEN a street name with 5-10 characters
- WHEN the SVG is generated
- THEN the viewBox width MUST be calculated based on character count
- AND the width MUST NOT be less than 300 pixels minimum
- AND the sign MUST NOT have excessive whitespace

#### Scenario: Width calculation for long text
- GIVEN a street name approaching the maximum character limit
- WHEN the SVG is generated
- THEN the viewBox width MUST accommodate the full text
- AND the width MUST NOT exceed 800 pixels maximum
- AND text MUST remain legible without overflow

#### Scenario: Width scaling per city
- GIVEN different cities have different font sizes and styling
- WHEN SVG width is calculated
- THEN each city MAY have a unique character-to-width scaling factor
- AND the scaling factor MUST account for the city's font size and weight

---

## MODIFIED Requirements

### Requirement: Client-Side SVG Generation
The application SHALL generate street sign SVGs entirely in the client's browser using JavaScript, supporting variable numbers of text placeholders per city.

#### Scenario: Three-placeholder template replacement
- GIVEN an SVG template with `{{street}}`, `{{postcode}}`, and `{{district}}` placeholders
- WHEN user text is inserted
- THEN all three placeholders MUST be replaced with corresponding input values
- AND special characters MUST be properly escaped for SVG
- AND the viewBox MUST be adjusted dynamically for text length

### Requirement: PNG Export Functionality
The application SHALL calculate PNG dimensions from actual SVG dimensions rather than fixed aspect ratios.

#### Scenario: PNG dimension calculation from SVG
- GIVEN an SVG with dynamically calculated dimensions
- WHEN PNG export is triggered
- THEN the PNG width MUST be 1000 pixels
- AND the PNG height MUST be calculated proportionally from the SVG's actual viewBox dimensions
- AND the aspect ratio MUST match the generated SVG exactly
