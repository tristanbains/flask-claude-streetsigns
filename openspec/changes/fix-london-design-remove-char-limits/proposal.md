# Proposal: Fix London Street Sign Design and Remove Character Limits

## Problem

The current implementation has two issues:

1. **London Design Inaccuracy**: The London street sign design does not match authentic London street signs. In real London signs, the postcode appears in red text positioned in the upper-right corner behind/near the street name, not as a separate centered line. The district name (e.g., "City of Westminster") appears in smaller red text at the bottom.

2. **Restrictive Character Limits**: The application enforces maximum character length constraints (e.g., street: 25 chars, district: 20 chars) which prevents users from entering longer authentic street names or district names that may legitimately exceed these limits.

## Proposed Solution

### 1. Fix London Street Sign Layout
Update the London SVG template to match authentic Westminster-style street signs:
- Postcode should appear in red (#CC0000) in the upper-right area of the sign
- Street name remains in black, left-aligned or centered
- District name appears in smaller red text at the bottom, prefixed with "CITY OF" or similar

### 2. Remove Character Limits
Remove all `max_length` constraints from city style definitions and UI enforcement:
- Remove `max_length` properties from all field configurations in `city_styles.json`
- Remove `maxLength` attribute setting in JavaScript
- Remove character counter display from UI
- Implement dynamic text fitting using font-size reduction or SVG width adjustment

## Impact

### Benefits
- **Authenticity**: London signs will match real-world Westminster street signs
- **Flexibility**: Users can enter full street and district names without artificial truncation
- **Better UX**: Removes frustration from hitting character limits on legitimate inputs

### Risks
- Extremely long text may require more aggressive font-size reduction
- SVG width may need to scale dynamically to accommodate very long street names
- Performance impact minimal (all client-side rendering)

## Scope

### Modified Specifications
- `street-sign-data`: London style colors and field configurations
- `svg-generation`: Text fitting logic and London template
- `ui-controls`: Character limit removal

### Modified Files
- `/data/city_styles.json` - Remove max_length, update London colors
- `/data/svg_templates.json` - Redesign London SVG layout
- `/static/js/street-sign-generator.js` - Remove character limits, add text fitting
- `/templates/index.html` - Remove character counter displays

## Out of Scope
- Other city style changes
- Server-side text processing
- Advanced text wrapping or multi-line support

## Success Criteria
1. London street signs visually match authentic Westminster signs (postcode in red, upper-right)
2. Users can enter street and district names of any length without errors
3. Text automatically scales/fits within sign boundaries
4. All existing functionality (downloads, URL sharing) continues to work
5. Cross-browser compatibility maintained

## Dependencies
None - all changes are self-contained within the frontend implementation.

## Timeline Estimate
- Implementation: 2-3 hours
- Testing: 1 hour
- Total: 3-4 hours
