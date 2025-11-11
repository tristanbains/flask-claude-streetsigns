# Implementation Tasks

## Phase 1: Data Layer Updates

### Task 1.1: Add postcode field to London city style
- Open `/data/city_styles.json`
- Locate the "london" city definition
- Add third field configuration after "district":
  ```json
  "postcode": {
    "required": false,
    "label": "Postcode",
    "max_length": 6
  }
  ```
- Add postcode_text styling to svg_components:
  ```json
  "postcode_text": {
    "font": "Arial, sans-serif",
    "size": 36,
    "color": "#000000",
    "weight": "bold"
  }
  ```
- Update placeholder_postcode value: "WC2"

**Validation**: JSON is valid, London has three fields (street, postcode, district)

### Task 1.2: Update London SVG template with postcode element
- Open `/data/svg_templates.json`
- Locate "london" template
- Parse existing SVG string and add postcode text element between street and district
- Position postcode at y=65 (between street at y=45 and district at y=85)
- Add {{postcode}} placeholder
- Add postcode to text_positions object with x, y, anchor properties
- Adjust district y-position if needed for better spacing

**Validation**: Template includes {{postcode}} placeholder, parses as valid SVG

---

## Phase 2: Dynamic Width Implementation

### Task 2.1: Create width calculation function
- Open `/static/js/street-sign-generator.js`
- Add new function `calculateSVGWidth(cityId, streetText)`
- Implement character-based width calculation:
  - Base formula: `width = baseWidth + (charCount * scalingFactor)`
  - Default scalingFactor: 15px per character
  - Get city-specific font size from cityStyles to adjust scaling
- Apply minimum constraint: 300px
- Apply maximum constraint: 800px
- Return calculated width

**Validation**: Function returns reasonable widths for test inputs (5 chars -> ~300px, 25 chars -> ~500-600px)

### Task 2.2: Modify generateSVG to use dynamic width
- In `generateSVG()` function, call `calculateSVGWidth()` before template processing
- Parse SVG template string to extract/modify viewBox attribute
- Update viewBox width with calculated value
- Update text element x-positions to center on new width (x = width / 2)
- Update rect element width to match viewBox width
- Handle cities with border decorations (adjust inner rects proportionally)

**Validation**: Generated SVG has dynamic viewBox width, text remains centered

### Task 2.3: Update PNG export dimension calculation
- In `downloadPNG()` function, remove aspect_ratio usage
- Parse the generated SVG's viewBox to extract actual width and height
- Calculate PNG dimensions maintaining 1000px target width:
  - `pngHeight = (1000 / svgWidth) * svgHeight`
- Update canvas dimensions accordingly

**Validation**: PNG downloads have correct proportions matching dynamic SVG

---

## Phase 3: UI Updates for London Postcode

### Task 3.1: Add postcode input field to HTML
- Open `/templates/index.html`
- In the text inputs section, add third input div between street and district
- Create input with id: `index--text-inputs--postcode`
- Add label with id: `index--text-inputs--postcode-label`
- Add character counter spans
- Set initial display: none (hidden by default)
- Apply consistent styling with other input fields

**Validation**: Postcode field exists in HTML, hidden by default

### Task 3.2: Implement conditional field visibility
- In `street-sign-generator.js`, add reference to postcode elements in `initializeElements()`
- Create new function `updateFieldVisibility(cityId)`
- Check if city has postcode field in configuration
- Show/hide postcode input based on city configuration
- Call this function in `setActiveCity()` after city change

**Validation**: Postcode field visible only when London selected

### Task 3.3: Update input labels function for postcode
- Modify `updateInputLabels(cityId)` function
- Add logic to handle postcode field if present in city style
- Set postcode label text from style configuration
- Set postcode maxlength attribute
- Update postcode character counter max value

**Validation**: Postcode field shows correct label and limits when London selected

---

## Phase 4: JavaScript Logic Updates

### Task 4.1: Extend generateSVG to handle three placeholders
- Modify `generateSVG()` signature to accept `postcodeText` parameter
- Add postcode placeholder replacement: `{{postcode}}`
- Handle cities without postcode (pass empty string)
- Escape postcode text same as other fields

**Validation**: SVG generation works with and without postcode parameter

### Task 4.2: Update preview function for three fields
- Modify `updatePreview()` to read postcode input value
- Pass postcode value to `generateSVG()`
- Use placeholder postcode from city style if input empty

**Validation**: Preview updates when typing in postcode field (London only)

### Task 4.3: Update input handlers for postcode
- Add input event listener to postcode field in `attachEventListeners()`
- Reuse existing input handler with debouncing
- Ensure character counter updates for postcode field

**Validation**: Real-time preview updates when typing in postcode field

### Task 4.4: Update random text function for postcode
- Modify `populatePlaceholderText()` to check for postcode field
- Populate postcode input if city has postcode configuration
- Use placeholder_postcode from city style

**Validation**: "Random Text" button populates postcode for London

---

## Phase 5: URL Parameter Handling

### Task 5.1: Extend URL parameter encoding
- Modify `updateURLParams()` to accept postcode parameter
- Add postcode to URLSearchParams if value exists
- Call from appropriate places with postcode value

**Validation**: URL includes &postcode=WC2 when London postcode is filled

### Task 5.2: Extend URL parameter decoding
- Modify `loadFromURLParams()` to read postcode parameter
- Populate postcode input if parameter exists and city supports it
- Handle missing postcode gracefully (use placeholder)

**Validation**: Opening URL with postcode parameter loads value correctly

---

## Phase 6: Download Function Updates

### Task 6.1: Update downloadSVG for postcode
- Modify `downloadSVG()` to read postcode input value
- Pass postcode to `generateSVG()` call
- No other changes needed (SVG handles it)

**Validation**: Downloaded SVG includes postcode text when present

### Task 6.2: Update downloadPNG for postcode
- Modify `downloadPNG()` to read postcode input value
- Pass postcode to `generateSVG()` call (for canvas rendering)
- Ensure PNG dimension calculation works with new dynamic width

**Validation**: Downloaded PNG includes postcode and has correct dimensions

---

## Phase 7: Testing and Validation

### Task 7.1: Test dynamic width with various text lengths
- Test with 5-character street name (expect ~300px width)
- Test with 15-character street name (expect ~400-500px width)
- Test with 30-character street name (expect width capped at ~800px)
- Verify text remains centered and legible at all widths
- Test across all 10 cities

**Validation**: All text lengths produce well-proportioned signs

### Task 7.2: Test London three-field functionality
- Select London, verify three fields appear
- Fill all three fields, verify preview updates
- Test Random Text button with London
- Test Random Style with London selected
- Download SVG and PNG with all three fields populated
- Verify authentic London sign appearance matches reference image

**Validation**: London signs display street, postcode (WC2), and borough correctly

### Task 7.3: Test URL parameter handling with postcode
- Create design with London + postcode, copy URL
- Open URL in new tab, verify exact reproduction
- Test URL without postcode parameter (should work)
- Test postcode parameter with non-London city (should ignore)

**Validation**: URL sharing works correctly with postcode

### Task 7.4: Test backward compatibility
- Verify all non-London cities work unchanged
- Verify two-field cities don't show postcode field
- Test existing URLs without postcode parameter
- Confirm no regressions in core functionality

**Validation**: All existing functionality intact, no cities broken

---

## Implementation Notes

### Parallelizable Tasks
- Phase 1 (1.1, 1.2) can be done in parallel
- Phase 3 (3.1, 3.2, 3.3) UI tasks can be done together
- Phase 4 (4.1-4.4) JavaScript updates can be batched
- Phase 5 (5.1, 5.2) URL tasks can be done together

### Dependencies
- Phase 2 depends on Phase 1 (need data structure in place)
- Phase 3 depends on Phase 1 (need field config)
- Phase 4 depends on Phase 2 and 3 (need dynamic width function and UI elements)
- Phase 5 depends on Phase 4 (need three-field support in place)
- Phase 6 depends on Phase 4 (need three-field SVG generation)
- Phase 7 happens after all features complete

### Critical Path
1. Add postcode field to data (1.1, 1.2)
2. Implement dynamic width calculation (2.1, 2.2)
3. Update UI for three fields (3.1, 3.2, 3.3)
4. Wire up JavaScript logic (4.1-4.4)
5. Test and validate (7.1-7.4)

### Estimated Effort
- Phase 1: 30 minutes (data file updates)
- Phase 2: 2 hours (dynamic width logic and SVG manipulation)
- Phase 3: 1 hour (HTML and conditional display)
- Phase 4: 2 hours (JavaScript updates for three fields)
- Phase 5: 45 minutes (URL parameter extension)
- Phase 6: 30 minutes (download function updates)
- Phase 7: 1.5 hours (comprehensive testing)

**Total Estimated Effort**: 8.25 hours
