# svg-generation Specification Delta

## MODIFIED Requirements

### Requirement: Text Fitting and Layout
The application SHALL ensure user text fits properly within each city's sign dimensions through dynamic scaling and width adjustment.

#### Scenario: Dynamic font size reduction for long text
- GIVEN user text exceeds the comfortable display width
- WHEN the SVG is generated
- THEN font size MUST be reduced proportionally to fit the text
- AND font size MAY be reduced to minimum 60% of original size
- AND text MUST remain readable at all scaling levels

#### Scenario: Dynamic SVG width expansion
- GIVEN user text is too long even with font size reduction
- WHEN the SVG is generated
- THEN the viewBox width MUST expand to accommodate the text
- AND the width MUST maintain reasonable aspect ratio (not exceed 5:1)
- AND height MUST remain constant unless city-specific rules apply

#### Scenario: London postcode positioning
- GIVEN the London city style SVG template
- WHEN the postcode is rendered
- THEN it MUST appear in the upper-right corner or right-aligned
- AND it MUST NOT overlap with the street name text
- AND it MUST use red color (#CC0000)

## REMOVED Requirements

### ~~Requirement: Maximum text length enforcement~~
~~GIVEN a city style has a `max_length` defined for a field~~
~~WHEN a user types in that field~~
~~THEN input MUST be limited to the specified character count~~

This requirement is removed. Text length is now unlimited, with dynamic fitting applied.

### ~~Requirement: Text overflow handling with truncation~~
~~GIVEN user text approaches the sign boundaries~~
~~WHEN the text is rendered in the SVG~~
~~THEN text MAY be truncated with an ellipsis if too long~~

This requirement is removed. Text is now fitted through scaling and width adjustment, not truncation.

## ADDED Requirements

### Requirement: Authentic London Street Sign Layout
The application SHALL render London street signs matching Westminster City Council's authentic design pattern.

#### Scenario: London postcode placement
- GIVEN a London street sign is generated
- WHEN a postcode value is provided
- THEN the postcode MUST appear in red (#CC0000)
- AND the postcode MUST be positioned in the upper-right area
- AND the postcode MUST NOT obscure the street name

#### Scenario: London district label
- GIVEN a London street sign is generated
- WHEN a district value is provided
- THEN the district MUST appear at the bottom in smaller red text
- AND it MAY be prefixed with "CITY OF" or similar authentic text
- AND it MUST match the styling of real Westminster signs

#### Scenario: London without postcode
- GIVEN a London street sign is generated
- WHEN no postcode value is provided
- THEN the sign MUST render correctly with just street name and optional district
- AND there MUST be no visual artifacts from missing postcode
