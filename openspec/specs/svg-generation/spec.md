# svg-generation Specification

## Purpose
TBD - created by archiving change initialize-street-sign-generator. Update Purpose after archive.
## Requirements
### Requirement: Client-Side SVG Generation
The application SHALL generate street sign SVGs entirely in the client's browser using JavaScript.

#### Scenario: Real-time preview generation
- GIVEN a user enters text in a street name input field
- WHEN the input value changes
- THEN the SVG preview MUST update within 100ms
- AND the update MUST happen without any server requests

#### Scenario: City style switching
- GIVEN a user selects a different city style
- WHEN the selection changes
- THEN the SVG preview MUST regenerate with the new city's template
- AND placeholder text MUST update to the new city's defaults
- AND the preview MUST render within 100ms

#### Scenario: Template placeholder replacement
- GIVEN an SVG template with `{{street}}` and `{{district}}` placeholders
- WHEN user text is inserted
- THEN placeholders MUST be replaced with actual user input
- AND special characters MUST be properly escaped for SVG
- AND text MUST be wrapped or truncated to fit the sign's dimensions

---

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
The application SHALL enable users to download their customized street signs as PNG files.

#### Scenario: PNG download trigger
- GIVEN a user clicks the "Download PNG" button
- WHEN the action is executed
- THEN the current SVG MUST be converted to a PNG image
- AND the PNG MUST have a width of exactly 1000 pixels
- AND the height MUST be proportional based on the city style's aspect ratio
- AND the file MUST be named `street-sign-[cityname]-[timestamp].png`

#### Scenario: PNG conversion process
- GIVEN an SVG needs to be converted to PNG
- WHEN the conversion happens
- THEN an HTML5 Canvas element MUST be used
- AND the canvas MUST render the SVG at the correct dimensions
- AND the canvas MUST be exported as a PNG Blob
- AND the Blob MUST be downloaded using the browser's download API

#### Scenario: PNG quality
- GIVEN a downloaded PNG file
- WHEN the file is examined
- THEN text MUST be sharp and readable
- AND colors MUST match the SVG preview exactly
- AND the aspect ratio MUST match the selected city style

---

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

