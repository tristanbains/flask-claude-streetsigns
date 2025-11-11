# Implementation Tasks

## Status: COMPLETED ✓

All tasks have been successfully implemented and tested. The Street Sign Generator application is fully functional.

**Completion Date**: 2025-11-11

**Key Deliverables**:
- ✓ Complete project documentation (README, CLAUDE.md, project.md)
- ✓ Data layer with 10 city styles and SVG templates
- ✓ Backend API endpoints serving city data
- ✓ Full UI implementation with city selector, text inputs, preview, and action buttons
- ✓ Client-side JavaScript for real-time SVG generation and preview
- ✓ SVG and PNG download functionality
- ✓ URL parameter handling for shareable designs
- ✓ Tailwind CSS build completed
- ✓ Application tested and verified working

---

## Phase 1: Documentation and Project Setup

### Task 1.1: Update project documentation
- Update `/README.md` to replace scaffold instructions with Street Sign Generator project overview
  - Add project name, description, and purpose
  - Include feature list (10 city styles, real-time preview, downloads, URL sharing)
  - Provide installation instructions (uv sync, npm install, make commands)
  - Add usage instructions for running the application
- Update `/CLAUDE.md` to replace scaffold state section with project context
  - Define current objective: "Build initial Street Sign Generator MVP"
  - List next steps: Implementation phases from this tasks file
  - Document key decision: Client-side SVG generation with no backend processing
- Update `/openspec/project.md` with project-specific information
  - Set project name: "Street Sign Generator"
  - Add project description and target users
  - Document tech stack specifics (client-side SVG generation, no database)

**Validation**: All three documentation files contain project-specific content with no scaffold references

---

## Phase 2: Data Layer Implementation

### Task 2.1: Create city styles data file
- Create `/data/city_styles.json` with definitions for 10 cities
- For each city include: name, placeholder_street, placeholder_district, aspect_ratio, fields configuration, svg_components specification
- Cities: paris, london, newyork, amsterdam, berlin, barcelona, tokyo, rome, vienna, brussels
- Start with complete definitions for Paris, London, and New York; add remaining 7 cities
- Ensure each city has unique visual characteristics (colors, fonts, borders)

**Validation**: File exists, contains valid JSON, includes all 10 city definitions with required fields

### Task 2.2: Create SVG templates data file
- Create `/data/svg_templates.json` with SVG markup for 10 cities
- Each template includes: valid SVG string with viewBox, {{street}} and {{district}} placeholders, text_positions object
- Coordinate text positions to match each city's visual style
- Ensure SVG elements use proper XML escaping and valid syntax
- Templates should be self-contained (no external dependencies)

**Validation**: File exists, contains valid JSON, all 10 templates parse as valid SVG, placeholders present

### Task 2.3: Create data loading utilities
- Create `/python/utils/data_loader.py` with utility functions
- Implement `load_city_styles()` function to read and parse `city_styles.json`
- Implement `load_svg_templates()` function to read and parse `svg_templates.json`
- Add error handling for file not found and JSON parsing errors
- Add type hints and docstrings for both functions

**Validation**: Functions exist, return dictionaries with city IDs as keys, handle errors gracefully

---

## Phase 3: Backend API Routes

### Task 3.1: Create city styles API endpoint
- Add route `@app.route('/api/city-styles')` in `app.py`
- Import and call `load_city_styles()` from data_loader utility
- Return JSON response with appropriate Content-Type header
- Add error handling for data loading failures

**Validation**: GET request to `/api/city-styles` returns 200 status with valid JSON containing all 10 cities

### Task 3.2: Create SVG templates API endpoint
- Add route `@app.route('/api/svg-templates')` in `app.py`
- Import and call `load_svg_templates()` from data_loader utility
- Return JSON response with appropriate Content-Type header
- Add error handling for data loading failures

**Validation**: GET request to `/api/svg-templates` returns 200 status with valid JSON containing all 10 templates

### Task 3.3: Update main route for application page
- Update existing `@app.route('/')` in `app.py`
- Ensure it renders the main application template
- Pass any necessary initial configuration to template

**Validation**: GET request to `/` returns 200 status and renders the main page

---

## Phase 4: Frontend Structure and Layout

### Task 4.1: Create main application template
- Update `/templates/index.html` to extend `base.html`
- Override `title` block: "Street Sign Generator"
- Override `header` block: Application title and brief tagline
- Override `content` block: Main layout structure with preview area, controls section, instructions
- Override `footer` block: Credits and brief usage notes
- Add `scripts` block for JavaScript inclusion (to be implemented later)
- Apply styling spec: Use `bg-gray-50` page background, `max-w-7xl mx-auto` container

**Validation**: Page loads with proper layout structure, inherits base template, follows styling spec

### Task 4.2: Create preview area HTML
- Add preview area section within content block
- Include prominent card container (`bg-white p-8 rounded-3xl shadow-lg`)
- Add SVG container element with unique ID: `index--preview--svg-container`
- Make container responsive: Scale preview based on viewport
- Add loading state indicator for initial render

**Validation**: Preview area is centrally positioned, responsive, follows styling spec

### Task 4.3: Create city selector HTML
- Add city selector section above preview area
- Create button group or dropdown with 10 city options (paris, london, newyork, etc.)
- Each city option has unique ID: `index--city-selector--[city-id]`
- Apply active state styling to default city (paris)
- Follow styling spec for buttons: `rounded-full`, appropriate hover states

**Validation**: All 10 cities displayed, Paris selected by default, follows styling spec

### Task 4.4: Create text input fields HTML
- Add form section below preview area
- Create street name input field with unique ID: `index--text-inputs--street`
- Create district input field with unique ID: `index--text-inputs--district`
- Add labels that will update dynamically based on selected city
- Include character counter displays if limits exist
- Apply styling spec: Input fields with proper padding, focus rings (`focus:ring-2 focus:ring-red-300`)

**Validation**: Both input fields visible, properly labeled, follow styling spec

### Task 4.5: Create action buttons HTML
- Add action buttons section below inputs
- Create "Random Text" button with ID: `index--actions--random-text`
- Create "Random Style" button with ID: `index--actions--random-style`
- Create "Download SVG" button with ID: `index--actions--download-svg`
- Create "Download PNG" button with ID: `index--actions--download-png`
- Apply styling spec: Primary CTA styling (`bg-gray-900 text-white hover:bg-gray-700 rounded-full shadow-xl`)

**Validation**: All buttons visible, properly styled according to styling spec

---

## Phase 5: Client-Side JavaScript Core

### Task 5.1: Create main JavaScript file structure
- Create `/static/js/street-sign-generator.js`
- Set up module structure with clear sections: Data loading, SVG generation, UI handlers, Exports
- Add initialization function that runs on DOMContentLoaded
- Include references to JavaScript file in template `scripts` block

**Validation**: JavaScript file loads without errors, initialization function runs on page load

### Task 5.2: Implement data fetching functions
- Create `fetchCityStyles()` function to GET `/api/city-styles`
- Create `fetchSVGTemplates()` function to GET `/api/svg-templates`
- Store fetched data in module-level variables for reuse
- Add error handling and user feedback for fetch failures
- Call both functions during initialization

**Validation**: Browser console shows successful API calls, data available in JavaScript

### Task 5.3: Implement SVG generation core logic
- Create `generateSVG(cityId, streetText, districtText)` function
- Fetch city style and SVG template for given cityId
- Replace `{{street}}` and `{{district}}` placeholders in template
- Escape special characters for SVG/XML safety
- Return complete SVG string
- Handle text fitting: Reduce font size if text too long, truncate if necessary

**Validation**: Function returns valid SVG string with user text inserted, special characters handled

### Task 5.4: Implement preview update function
- Create `updatePreview()` function
- Get current city selection, street text, and district text from UI
- Call `generateSVG()` with current values
- Update SVG container innerHTML with generated SVG
- Ensure function executes in under 100ms

**Validation**: Preview updates when called, shows generated SVG, completes quickly

---

## Phase 6: UI Interaction Handlers

### Task 6.1: Implement city selector handlers
- Add click event listeners to all city selector buttons
- On click: Update active state styling, call `updatePreview()`, update URL parameters
- Update input field labels based on city-specific terminology
- Update placeholder text in inputs to match city defaults

**Validation**: Clicking city updates preview, input labels, and URL; active state visible

### Task 6.2: Implement text input handlers
- Add input event listeners to street and district fields
- On input: Call `updatePreview()` with debouncing (max 50ms delay)
- Update character counter displays if limits exist
- Enforce maximum length if defined in city style
- Update URL parameters as text changes

**Validation**: Typing updates preview in real-time (<100ms lag), character limits enforced, URL updates

### Task 6.3: Implement random text button handler
- Add click event listener to "Random Text" button
- On click: Get placeholder text from current city style
- Populate street and district inputs with placeholder values
- Call `updatePreview()` to show randomized text

**Validation**: Button populates inputs with current city's placeholder text, preview updates

### Task 6.4: Implement random style button handler
- Add click event listener to "Random Style" button
- On click: Select random city ID from available cities
- Update city selector active state
- Populate inputs with new city's placeholder text
- Call `updatePreview()` to show random city style

**Validation**: Button changes city and text randomly, preview and UI update correctly

---

## Phase 7: Export Functionality

### Task 7.1: Implement SVG download function
- Create `downloadSVG()` function
- Get current SVG from preview container
- Create Blob with SVG content and type 'image/svg+xml'
- Generate filename: `street-sign-[cityname]-[timestamp].svg`
- Create download link with URL.createObjectURL and trigger click
- Clean up object URL after download

**Validation**: Clicking "Download SVG" downloads valid SVG file with correct filename

### Task 7.2: Implement PNG conversion and download function
- Create `downloadPNG()` function
- Create temporary canvas element with correct dimensions (1000px width)
- Calculate height based on current city's aspect ratio
- Draw SVG to canvas using Image object and canvas context
- Convert canvas to PNG Blob
- Generate filename: `street-sign-[cityname]-[timestamp].png`
- Trigger download similar to SVG download
- Clean up temporary elements

**Validation**: Clicking "Download PNG" downloads 1000px-wide PNG with correct aspect ratio, sharp text

### Task 7.3: Add download button event listeners
- Add click event listener to "Download SVG" button calling `downloadSVG()`
- Add click event listener to "Download PNG" button calling `downloadPNG()`
- Add brief visual feedback (button state change) during download process
- Handle potential errors (e.g., canvas rendering failure) with user feedback

**Validation**: Both download buttons work, files download correctly, errors handled gracefully

---

## Phase 8: URL Parameter Handling

### Task 8.1: Implement URL parameter encoding
- Create `updateURLParams(cityId, streetText, districtText)` function
- Build query string with URLSearchParams
- Update browser URL using history.pushState() (no page reload)
- Call this function whenever city or text changes

**Validation**: URL updates with parameters when configuration changes, no page reload occurs

### Task 8.2: Implement URL parameter decoding on page load
- Create `loadFromURLParams()` function
- Parse URL query parameters using URLSearchParams
- If city parameter exists: Set city selector and update active state
- If street/district parameters exist: Populate input fields
- Call `updatePreview()` with loaded configuration
- Call this function during initialization

**Validation**: Opening URL with parameters loads exact configuration, preview renders correctly

### Task 8.3: Add optional share button (if time permits)
- Create "Share" button with ID: `index--actions--share`
- Add click event listener to copy current URL to clipboard
- Use Clipboard API (navigator.clipboard.writeText)
- Show brief confirmation message ("Link copied!")
- Style button according to styling spec (secondary button style)

**Validation**: Share button copies URL to clipboard, confirmation message appears

---

## Phase 9: Polish and Validation

### Task 9.1: Test across browsers
- Test application in Chrome (latest version)
- Test application in Firefox (latest version)
- Test application in Safari (latest version)
- Test application in Edge (latest version)
- Verify SVG rendering, preview updates, and downloads work identically
- Fix any cross-browser compatibility issues

**Validation**: Application works identically in all four browsers

### Task 9.2: Test mobile responsiveness
- Test application on mobile device or browser emulator (320px width)
- Verify preview scales appropriately
- Verify all controls are accessible and functional with touch
- Verify downloads work on mobile browsers
- Adjust layout if necessary for better mobile experience

**Validation**: Application works on mobile devices, all features functional, layout appropriate

### Task 9.3: Verify all success criteria
- Verify: Application loads with Paris style and placeholder text ✓
- Verify: Can select any of 10 cities, preview updates <100ms ✓
- Verify: Real-time text input updates preview with no lag ✓
- Verify: Random buttons generate appropriate text ✓
- Verify: SVG download produces valid file ✓
- Verify: PNG download produces 1000px-wide image with correct aspect ✓
- Verify: URL parameters encode/decode correctly ✓
- Verify: Shared URLs reproduce exact design ✓
- Verify: All processing client-side (no API calls after page load) ✓
- Verify: Works on Chrome, Firefox, Safari, Edge and mobile (320px+) ✓

**Validation**: All 10 success criteria from proposal met

### Task 9.4: Code cleanup and final review
- Remove console.log statements and debug code
- Add code comments for complex logic
- Verify all files follow architecture and styling specs
- Run `openspec validate initialize-street-sign-generator --strict`
- Fix any validation errors or warnings

**Validation**: Code is clean, well-commented, passes validation

---

## Implementation Notes

### Parallelizable Tasks
- Phase 2 tasks (2.1, 2.2, 2.3) can be worked on in parallel
- Phase 3 tasks (3.1, 3.2) can be implemented in parallel
- Phase 4 tasks (4.1-4.5) can be built in parallel once 4.1 structure exists
- Phase 7 tasks (7.1, 7.2) can be developed in parallel

### Dependencies
- Phase 3 depends on Phase 2 (data files must exist before API routes work)
- Phase 4 depends on Phase 3 (API routes must work for data fetching)
- Phase 5 depends on Phase 4 (HTML structure needed for JavaScript)
- Phase 6 depends on Phase 5 (core JavaScript must exist before handlers)
- Phase 7 depends on Phase 5 (SVG generation needed before export)
- Phase 8 can be implemented after Phase 6 (needs UI state management)
- Phase 9 happens after all features complete

### Estimated Effort
- Phase 1: 30 minutes (documentation updates)
- Phase 2: 2 hours (data file creation, especially SVG templates)
- Phase 3: 30 minutes (simple API routes)
- Phase 4: 1.5 hours (HTML structure and layout)
- Phase 5: 2 hours (core JavaScript logic)
- Phase 6: 2 hours (UI interaction handlers)
- Phase 7: 1.5 hours (export functionality)
- Phase 8: 1 hour (URL parameter handling)
- Phase 9: 2 hours (testing, validation, polish)

**Total Estimated Effort**: 13 hours
