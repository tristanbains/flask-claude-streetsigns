# Street Sign Data Management Specification Changes

## MODIFIED Requirements

### Requirement: City Style Data Structure
The application SHALL define street sign styles for 10 iconic cities in a structured JSON format, with support for variable numbers of text fields per city.

#### Scenario: City with three text fields
- GIVEN the London city style definition
- WHEN the fields configuration is examined
- THEN it MUST include three field definitions: street, postcode, and district
- AND each field MUST have label, max_length, and required properties

#### Scenario: Postcode field configuration for London
- GIVEN the London city style in `city_styles.json`
- WHEN the fields object is parsed
- THEN the postcode field MUST be present
- AND postcode field MUST have label "Postcode"
- AND postcode field MUST have max_length of 6
- AND postcode field MUST be required: false

#### Scenario: SVG components for three-text cities
- GIVEN a city style with three text fields
- WHEN svg_components is validated
- THEN it MUST include styling for: street_text, postcode_text (if applicable), and district_text
- AND each text component MUST specify font, size, color, and weight
