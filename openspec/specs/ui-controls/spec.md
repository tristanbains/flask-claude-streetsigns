# ui-controls Specification

## Purpose
TBD - created by archiving change initialize-street-sign-generator. Update Purpose after archive.
## Requirements
### Requirement: City Style Selector
The application SHALL provide an intuitive interface for users to select from 10 city styles.

#### Scenario: City selector display
- GIVEN the main application page is loaded
- WHEN the page renders
- THEN a city style selector MUST be visible above the preview area
- AND it MUST display all 10 city options
- AND the default selected city MUST be "Paris"

#### Scenario: City selection interaction
- GIVEN a user clicks on a different city in the selector
- WHEN the selection is made
- THEN the selected city MUST be visually highlighted
- AND the preview MUST update to show that city's style
- AND the text input labels MUST update to match city-specific terminology

#### Scenario: Visual city representation
- GIVEN the city selector is displayed
- WHEN a user views the options
- THEN each city MUST show its name clearly
- AND cities MAY include small preview icons or color indicators
- AND the selector MUST be usable on mobile devices

---

### Requirement: Text Input Fields
The application SHALL provide text input fields for customizing street sign content.

#### Scenario: Primary street name input
- GIVEN the application page is displayed
- WHEN the user views the form
- THEN a text input field for street name MUST be visible
- AND it MUST be labeled according to the selected city's convention
- AND it MUST show real-time character count if a limit exists

#### Scenario: Secondary district/area input
- GIVEN a city style with an optional district field
- WHEN that city is selected
- THEN a secondary text input field MUST appear
- AND it MUST be labeled with city-specific terminology (e.g., "Arrondissement", "Borough")
- AND it MUST be clearly marked as optional if not required

#### Scenario: Real-time preview updates
- GIVEN a user types in any text input field
- WHEN a character is added or removed
- THEN the SVG preview MUST update in real-time
- AND there MUST be no perceptible lag (< 100ms)
- AND cursor focus MUST remain in the input field

---

### Requirement: Randomization Controls
The application SHALL provide buttons to randomize city styles and text content.

#### Scenario: Random text button
- GIVEN a user clicks the "Random Text" button
- WHEN the button is activated
- THEN the current city style MUST remain the same
- AND the street name field MUST populate with that city's placeholder text
- AND the district field MUST populate with that city's placeholder district
- AND the preview MUST update to show the random text

#### Scenario: Random style button
- GIVEN a user clicks the "Random Style" button
- WHEN the button is activated
- THEN a random city MUST be selected
- AND the preview MUST update to show the new city's style
- AND the text fields MUST populate with the new city's placeholder text
- AND the city selector MUST update to reflect the new selection

---

### Requirement: Download Controls
The application SHALL provide clearly labeled download buttons for SVG and PNG formats.

#### Scenario: Download buttons visibility
- GIVEN the application page is displayed
- WHEN the user views the controls
- THEN a "Download SVG" button MUST be visible
- AND a "Download PNG" button MUST be visible
- AND both buttons MUST be styled according to the styling specification
- AND buttons MUST be positioned logically near the preview area

#### Scenario: Download button states
- GIVEN a download button is available
- WHEN a user hovers over the button
- THEN visual feedback MUST be provided (hover state)
- WHEN a user clicks the button
- THEN the button MUST show a brief loading or success state
- AND the file download MUST initiate immediately

---

### Requirement: URL Parameter Handling
The application SHALL support shareable URLs with configuration parameters.

#### Scenario: URL parameter encoding on change
- GIVEN a user selects a city and enters custom text
- WHEN the configuration changes
- THEN the browser URL MUST update with query parameters
- AND parameters MUST include: `?city=[id]&street=[text]&district=[text]`
- AND text values MUST be properly URL-encoded

#### Scenario: URL parameter decoding on load
- GIVEN a user opens a URL with configuration parameters
- WHEN the page loads
- THEN the city selector MUST reflect the city from the URL
- AND the text fields MUST be populated with decoded URL values
- AND the preview MUST render with the URL configuration

#### Scenario: Share button functionality
- GIVEN a user clicks a "Share" button (if implemented)
- WHEN the button is activated
- THEN the current URL with parameters MUST be copied to the clipboard
- AND a confirmation message MUST be shown to the user

---

### Requirement: Preview Area Display
The application SHALL provide a prominent, responsive preview area for real-time design visualization.

#### Scenario: Preview area layout
- GIVEN the main application page is loaded
- WHEN the page renders
- THEN a large preview area MUST be centrally positioned
- AND it MUST be the most visually prominent element on the page
- AND it MUST be contained within a card or bordered container

#### Scenario: Preview responsiveness
- GIVEN the preview area is displayed
- WHEN the viewport size changes (desktop to mobile)
- THEN the preview MUST scale proportionally
- AND the aspect ratio of the street sign MUST be maintained
- AND the preview MUST remain visible without horizontal scrolling on screens 320px+

#### Scenario: Initial preview state
- GIVEN the page loads for the first time without URL parameters
- WHEN the preview renders
- THEN it MUST show Paris style by default
- AND it MUST display "Rue de Rivoli" as the placeholder street name
- AND it MUST display "1er Arrondissement" as the placeholder district

---

### Requirement: User Feedback and Validation
The application SHALL provide clear feedback for user actions and input validation.

#### Scenario: Input validation messages
- GIVEN a text input field has a character limit
- WHEN the user reaches the limit
- THEN further input MUST be prevented
- AND a visual indicator MUST show the limit has been reached

#### Scenario: Action confirmation
- GIVEN a user completes a download action
- WHEN the file is generated
- THEN a brief success message or indicator MAY be displayed
- AND the user MUST have confidence the action completed successfully

