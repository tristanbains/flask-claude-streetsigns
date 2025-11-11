# UI Controls and Interaction Specification Changes

## MODIFIED Requirements

### Requirement: Text Input Fields
The application SHALL provide text input fields for customizing street sign content, with support for variable numbers of fields per city.

#### Scenario: Three-field city input display
- GIVEN London city is selected
- WHEN the input form is rendered
- THEN three input fields MUST be visible: street, postcode, and district
- AND the postcode field MUST be positioned between street and district fields
- AND the postcode field MUST be labeled "Postcode"

#### Scenario: Conditional field visibility
- GIVEN a city style with only two text fields
- WHEN that city is selected
- THEN only street and district fields MUST be visible
- AND the postcode field (if present in DOM) MUST be hidden
- WHEN London is selected
- THEN the postcode field MUST become visible

#### Scenario: Three-field character counting
- GIVEN London city with three input fields
- WHEN text is entered in any field
- THEN each field MUST display its own character counter
- AND character limits MUST be enforced per field configuration

---

### Requirement: URL Parameter Handling
The application SHALL support URL parameters for all city-specific fields including optional postcode.

#### Scenario: URL parameter encoding with postcode
- GIVEN London is selected with street, postcode, and district values entered
- WHEN the configuration changes
- THEN the URL MUST include parameters: `?city=london&street=[text]&postcode=[text]&district=[text]`
- AND all text values MUST be properly URL-encoded

#### Scenario: URL parameter decoding with postcode
- GIVEN a URL with postcode parameter
- WHEN the page loads
- THEN the postcode input field MUST be populated with the decoded URL value
- AND the preview MUST render with the postcode text

#### Scenario: URL parameter optional postcode
- GIVEN a URL without postcode parameter
- WHEN London is loaded
- THEN the postcode field MUST be empty (showing placeholder)
- AND the application MUST function normally without error
