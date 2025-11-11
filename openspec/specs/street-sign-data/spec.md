# street-sign-data Specification

## Purpose
TBD - created by archiving change initialize-street-sign-generator. Update Purpose after archive.
## Requirements
### Requirement: City Style Data Structure
The application SHALL define street sign styles for 10 iconic cities in a structured JSON format.

#### Scenario: City styles data file exists
- GIVEN the application is initialized
- WHEN the data directory is examined
- THEN `/data/city_styles.json` MUST exist
- AND it MUST contain exactly 10 city style definitions

#### Scenario: City style completeness
- GIVEN a city style definition in `city_styles.json`
- WHEN the definition is validated
- THEN it MUST include:
  - `name` (string): Display name of the city
  - `placeholder_street` (string): Default street name for that city
  - `placeholder_district` (string): Default area/borough/district
  - `aspect_ratio` (float): Width-to-height ratio for the sign
  - `fields` (object): Configuration for street and district input fields
  - `svg_components` (object): Visual styling specifications

#### Scenario: Required city styles
- GIVEN the city styles data file
- WHEN the file is parsed
- THEN it MUST include styles for: paris, london, newyork, amsterdam, berlin, barcelona, tokyo, rome, vienna, brussels

---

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

