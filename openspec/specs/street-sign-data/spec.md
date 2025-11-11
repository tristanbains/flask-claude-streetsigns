# street-sign-data Specification

## Purpose
TBD - created by archiving change initialize-street-sign-generator. Update Purpose after archive.
## Requirements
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

### Requirement: SVG Template Data
The application SHALL store base SVG template structures for each city style.

#### Scenario: SVG templates file exists
- GIVEN the application is initialized
- WHEN the data directory is examined
- THEN `/data/svg_templates.json` MUST exist
- AND it MUST contain template definitions for all 10 cities

#### Scenario: SVG template structure
- GIVEN an SVG template definition
- WHEN the template is validated
- THEN it MUST include:
  - `template` (string): Valid SVG markup with `{{street}}` and `{{district}}` placeholders
  - `text_positions` (object): Coordinate specifications for text placement
  - `viewBox` attribute in the SVG template

#### Scenario: Text position coordinates
- GIVEN a text position definition
- WHEN coordinates are specified
- THEN each text element MUST have:
  - `x` (number): Horizontal coordinate
  - `y` (number): Vertical coordinate
  - `anchor` (string): Text anchor point (start, middle, end)

---

### Requirement: Style Data API Endpoint
The application SHALL provide a JSON API endpoint to serve city style data to the frontend.

#### Scenario: City styles API route
- GIVEN the application is running
- WHEN a GET request is made to `/api/city-styles`
- THEN it MUST return HTTP 200 status
- AND the response MUST be valid JSON containing all city style definitions
- AND the Content-Type header MUST be `application/json`

#### Scenario: SVG templates API route
- GIVEN the application is running
- WHEN a GET request is made to `/api/svg-templates`
- THEN it MUST return HTTP 200 status
- AND the response MUST be valid JSON containing all SVG template definitions
- AND the Content-Type header MUST be `application/json`

---

### Requirement: Data Loading Utilities
The application SHALL provide Python utility functions to load and validate data files.

#### Scenario: Load city styles utility
- GIVEN the application needs to access city style data
- WHEN the data is loaded
- THEN a function `load_city_styles()` MUST exist in `/python/utils/data_loader.py`
- AND it MUST return a dictionary with city IDs as keys
- AND it MUST handle file read errors gracefully

#### Scenario: Load SVG templates utility
- GIVEN the application needs to access SVG templates
- WHEN the templates are loaded
- THEN a function `load_svg_templates()` MUST exist in `/python/utils/data_loader.py`
- AND it MUST return a dictionary with city IDs as keys
- AND it MUST handle file read errors gracefully

