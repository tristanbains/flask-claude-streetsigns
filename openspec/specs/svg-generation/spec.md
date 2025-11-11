# svg-generation Specification

## Purpose
TBD - created by archiving change initialize-street-sign-generator. Update Purpose after archive.
## Requirements
### Requirement: Client-Side SVG Generation
The application SHALL generate street sign SVGs entirely in the client's browser using JavaScript, supporting variable numbers of text placeholders per city.

#### Scenario: Three-placeholder template replacement
- GIVEN an SVG template with `{{street}}`, `{{postcode}}`, and `{{district}}` placeholders
- WHEN user text is inserted
- THEN all three placeholders MUST be replaced with corresponding input values
- AND special characters MUST be properly escaped for SVG
- AND the viewBox MUST be adjusted dynamically for text length

### Requirement: SVG Export Functionality
The application SHALL enable users to download their customized street signs as SVG files.

#### Scenario: SVG download trigger
- GIVEN a user clicks the "Download SVG" button
- WHEN the action is executed
- THEN the current SVG preview MUST be exported as a file
- AND the file MUST be named `street-sign-[cityname]-[timestamp].svg`
- AND the download MUST happen client-side without server involvement

#### Scenario: SVG file validity
- GIVEN a downloaded SVG file
- WHEN the file is opened in a browser or vector editor
- THEN it MUST render correctly without errors
- AND it MUST be scalable without quality loss
- AND it MUST maintain all fonts, colors, and layout properties

---

### Requirement: PNG Export Functionality
The application SHALL calculate PNG dimensions from actual SVG dimensions rather than fixed aspect ratios.

#### Scenario: PNG dimension calculation from SVG
- GIVEN an SVG with dynamically calculated dimensions
- WHEN PNG export is triggered
- THEN the PNG width MUST be 1000 pixels
- AND the PNG height MUST be calculated proportionally from the SVG's actual viewBox dimensions
- AND the aspect ratio MUST match the generated SVG exactly

### Requirement: Text Fitting and Layout
The application SHALL ensure user text fits properly within each city's sign dimensions.

#### Scenario: Maximum text length enforcement
- GIVEN a city style has a `max_length` defined for a field
- WHEN a user types in that field
- THEN input MUST be limited to the specified character count
- AND the input field MUST display the character limit

#### Scenario: Text overflow handling
- GIVEN user text approaches the sign boundaries
- WHEN the text is rendered in the SVG
- THEN font size MAY be reduced to fit longer text
- OR text MAY be truncated with an ellipsis if too long
- AND text MUST remain readable at minimum 80% of original size

---

### Requirement: Cross-Browser Compatibility
The application SHALL generate and export SVGs that work consistently across modern browsers.

#### Scenario: Browser support
- GIVEN the application is accessed in Chrome, Firefox, Safari, or Edge
- WHEN SVG generation and download features are used
- THEN all features MUST work identically
- AND SVG rendering MUST be consistent across browsers
- AND downloads MUST function without polyfills or special handling

#### Scenario: Mobile device support
- GIVEN the application is accessed on a mobile device (320px+ width)
- WHEN interacting with preview and controls
- THEN the preview MUST be responsive and visible
- AND touch interactions MUST work for all buttons and inputs
- AND downloads MUST be triggered correctly on mobile browsers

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

