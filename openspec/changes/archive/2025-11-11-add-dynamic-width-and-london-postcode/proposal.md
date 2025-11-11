# Proposal: Add Dynamic Width Street Signs and London Postcode Field

## Why

The current implementation uses fixed aspect ratios for street signs, resulting in excessive whitespace for short street names and cramped text for longer names. This reduces visual quality and authenticity.

Additionally, London street signs in reality have three distinct text elements (street name, postcode, and borough), but the current implementation only supports two fields (street and district). This limits the authenticity of London sign generation.

**User Value**:
- Better visual balance for all street name lengths
- More authentic London street signs matching real-world format
- Improved print quality with appropriately-sized designs

## What Changes

### Dynamic Width Implementation
- SVG viewBox width will be calculated dynamically based on text content length
- Base width determined by character count with per-city scaling factors
- Minimum and maximum width constraints to maintain usability
- PNG export will calculate dimensions from actual SVG dimensions instead of fixed aspect ratio

### London Postcode Field
- Add third field "postcode" to London city style configuration
- Update London SVG template to include postcode positioning between street name and district
- UI automatically shows postcode field when London is selected
- JavaScript handles three-field configuration for London while maintaining two-field support for other cities

### Backward Compatibility
- aspect_ratio retained in city_styles.json for reference/fallback but not used for width calculation
- Existing SVG templates remain valid (dynamic width applied via JavaScript manipulation)
- All other city configurations unchanged (only London gains third field)

## Impact

### Files Modified
- `/data/city_styles.json` - Add postcode field configuration to London
- `/data/svg_templates.json` - Update London template with postcode element
- `/static/js/street-sign-generator.js` - Dynamic width calculation, three-field support
- `/templates/index.html` - Third input field for London postcode (conditionally displayed)

### What Stays The Same
- City selector UI and functionality
- Download SVG/PNG buttons and core export logic
- URL parameter handling (extended to support postcode)
- All non-London city configurations
- Real-time preview updates

## Dependencies

None - this change builds on existing svg-generation, street-sign-data, and ui-controls specifications.

## Related Changes

None

## Risks and Mitigations

### Risk: Dynamic width may produce awkward proportions for very short or very long names
**Mitigation**: Implement minimum width (300px) and maximum width (800px) constraints; test with extreme cases

### Risk: Three-field UI may confuse users on non-London cities
**Mitigation**: Conditionally show/hide postcode field based on city selection; clear labeling

### Risk: URL parameter changes may break existing shared links
**Mitigation**: Postcode is optional parameter; existing links without postcode continue to work

### Risk: PNG export dimensions may not match user expectations without aspect ratio
**Mitigation**: Calculate PNG dimensions to maintain 1000px width target, adjust height based on actual SVG aspect

## Success Criteria

- [ ] Short street names (5-10 chars) produce compact signs without excessive whitespace
- [ ] Long street names (25-30 chars) fit legibly without text overflow
- [ ] London style displays three fields: Street Name, Postcode, Borough
- [ ] London postcode positioned correctly between street name and borough in authentic format
- [ ] PNG downloads maintain 1000px width with proportional height based on dynamic dimensions
- [ ] URL parameters encode/decode London postcode correctly
- [ ] All other cities continue to function with two fields as before
- [ ] Preview updates remain under 100ms for all text lengths
