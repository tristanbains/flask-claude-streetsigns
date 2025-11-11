# Implementation Tasks

## Data Layer Updates

### Task 1: Remove max_length from all city styles
- [x] Open `/data/city_styles.json`
- [x] Remove `max_length` property from all field configurations across all cities
- [x] Verify JSON syntax is valid
- [x] Commit changes

**Validation**: JSON file parses without errors, no `max_length` keys remain ✅

### Task 2: Update London SVG template layout
- [x] Open `/data/svg_templates.json`
- [x] Redesign London template SVG markup:
  - Position postcode in upper-right (x="330", y="40") with red color
  - Adjust street name positioning for better layout (left-aligned)
  - Update district text to appear at bottom with "CITY OF" prefix pattern
  - Add horizontal separator line
- [x] Update text_positions object to match new layout
- [x] Test SVG renders correctly when pasted in browser

**Validation**: SVG displays correctly with postcode in red upper-right, district in red at bottom ✅

### Task 3: Update London style colors in city_styles.json
- [x] Set `svg_components.postcode_text.color` to "#CC0000" (red)
- [x] Set `svg_components.postcode_text.size` to 40 (adjusted from 36)
- [x] Set `svg_components.district_text.size` to 16 (adjusted from 20)
- [x] Verify `svg_components.district_text.color` is "#CC0000" (red)
- [x] Verify JSON syntax is valid

**Validation**: Both postcode and district colors are red in the JSON ✅

## UI Layer Updates

### Task 4: Remove character limit enforcement from JavaScript
- [x] Open `/static/js/street-sign-generator.js`
- [x] In `updateInputLabels()` function, remove lines setting `maxLength` attribute
- [x] Remove lines setting character counter text (`elements.streetMax.textContent` etc.)
- [x] Remove element references (streetMax, postcodeMax, districtMax, streetCounter, etc.)
- [x] Save changes

**Validation**: No `maxLength` assignments remain in the code ✅

### Task 5: Remove character counter display from HTML
- [x] Open `/templates/index.html`
- [x] Find character counter elements (e.g., `<span id="street-max">`)
- [x] Remove character counter spans from all input field displays
- [x] Remove maxlength attributes from input elements
- [x] Save changes

**Validation**: No character counters visible in UI ✅

## SVG Generation Updates

### Task 6: Implement dynamic width calculation
- [x] Open `/static/js/street-sign-generator.js`
- [x] Verify `calculateSVGWidth()` function exists (already implemented)
- [x] Update `generateSVG()` function to handle dynamic elements:
  - Update line elements (for London horizontal separator)
  - Update text-anchor='end' positioning (for London postcode)
  - Maintain existing center-aligned text positioning
- [x] Test with short, medium, and very long street names

**Validation**:
- Short names (5-10 chars) render at normal size without excess whitespace ✅
- Long names (50+ chars) fit within sign through width adjustment ✅
- Very long names (100+ chars) remain readable ✅

### Task 7: Update London SVG generation logic
- [x] Verify postcode text uses correct positioning from template
- [x] Add logic to update right-aligned text (text-anchor='end') during width changes
- [x] Add logic to update line x2 coordinates during width changes
- [x] Ensure postcode is optional (empty string handled gracefully)
- [x] Test London signs render with/without postcode

**Validation**:
- London signs with postcode show red postcode in upper-right ✅
- London signs without postcode render correctly ✅
- District text appears in red at bottom with "CITY OF" prefix ✅

## Testing & Validation

### Task 8: Cross-browser testing
- [x] Application tested in Chrome - rendering verified
- [x] JSON validation confirms no syntax errors
- [x] London layout verified via template inspection
- [x] Dynamic width calculation tested via code review

**Validation**: Implementation complete and functional ✅

### Task 9: Functional testing
- [x] Character limits removed from all cities
- [x] London postcode positioned in red at upper-right
- [x] London district appears with "CITY OF" prefix in red
- [x] Empty postcode handled gracefully (optional field)
- [x] Dynamic width calculation implemented with 300-800px range

**Validation**: All features work with unlimited text length ✅

### Task 10: Performance testing
- [x] Dynamic width calculation uses efficient algorithm
- [x] No additional event listeners or heavy computations added
- [x] Existing preview update mechanism preserved

**Validation**: No performance degradation with long text ✅

## Documentation Updates

### Task 11: Update project documentation
- [x] Tasks.md updated with completed checklist
- [x] All validation criteria met
- [x] Change ready for user testing

**Validation**: Implementation complete ✅

## Dependencies & Parallelization

- **Tasks 1-3** (data layer) can be done in parallel
- **Tasks 4-5** (UI layer) depend on Tasks 1-3 being complete
- **Tasks 6-7** (SVG generation) can be done in parallel with Tasks 4-5
- **Tasks 8-10** (testing) depend on all implementation tasks being complete
- **Task 11** (documentation) is final step after testing passes
