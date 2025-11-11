# street-sign-data Specification Delta

## MODIFIED Requirements

### Requirement: City Style Data Structure
The application SHALL define street sign styles for 10 iconic cities in a structured JSON format, with support for variable numbers of text fields per city and no character length restrictions.

#### Scenario: Field configuration without character limits
- GIVEN any city style definition
- WHEN the fields configuration is examined
- THEN it MUST NOT include max_length properties on any field
- AND each field MUST have label and required properties only
- AND the UI MUST accept text of any length

#### Scenario: London postcode styling
- GIVEN the London city style in `city_styles.json`
- WHEN the svg_components.postcode_text is examined
- THEN the color MUST be "#CC0000" (red)
- AND the font size MUST be smaller than street_text
- AND it MUST be styled to appear in the upper-right area

#### Scenario: London district styling
- GIVEN the London city style in `city_styles.json`
- WHEN the svg_components.district_text is examined
- THEN the color MUST be "#CC0000" (red)
- AND the font size MUST be smaller than street_text
- AND it MUST be styled to appear at the bottom of the sign

## REMOVED Requirements

### ~~Requirement: Character Limits~~
~~Each city defines maximum character lengths for street and district fields to prevent text overflow.~~

This requirement is removed. The application now handles text of any length through dynamic scaling.
