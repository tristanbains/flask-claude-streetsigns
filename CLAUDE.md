<!-- OPENSPEC:START -->
# OpenSpec Instructions

These instructions are for AI assistants working in this project.

Always open `@/openspec/AGENTS.md` when the request:
- Mentions planning or proposals (words like proposal, spec, change, plan)
- Introduces new capabilities, breaking changes, architecture shifts, or big performance/security work
- Sounds ambiguous and you need the authoritative spec before coding

Use `@/openspec/AGENTS.md` to learn:
- How to create and apply change proposals
- Spec format and conventions
- Project structure and guidelines

Keep this managed block so 'openspec update' can refresh the instructions.

<!-- OPENSPEC:END -->

# Project Context for Claude

## Current Objective

Build the initial Street Sign Generator MVP that enables users to create custom, city-authentic street sign designs for wall art with 10 iconic international city styles.

## Next Steps

### Phase 1: Core Implementation ✓
- [x] Update project documentation (README, CLAUDE.md, project.md)
- [x] Create city style and SVG template data files
- [x] Build data loading utilities and API endpoints
- [x] Implement main UI template with preview, controls, and inputs
- [x] Create client-side JavaScript for SVG generation and preview

### Phase 2: Features & Polish
- [ ] Add text fitting logic for long street names
- [ ] Implement additional city styles beyond initial 3-4
- [ ] Optimize SVG rendering performance
- [ ] Add visual feedback for downloads and actions
- [ ] Create share button with clipboard API

### Phase 3: Testing & Validation
- [ ] Test across Chrome, Firefox, Safari, Edge
- [ ] Test mobile responsiveness (320px+ width)
- [ ] Verify all download formats (SVG and PNG)
- [ ] Validate URL parameter sharing
- [ ] Performance testing for real-time preview

## Key Decisions

### Client-Side SVG Generation
**Decision**: All SVG generation and export happens in the browser using JavaScript, with no server-side processing.

**Rationale**:
- Instant feedback with no network latency
- Reduces server load and complexity
- Enables offline functionality after initial page load
- Simplifies deployment (static hosting possible)

**Trade-offs**: Limited to browser capabilities, requires JavaScript enabled

### Template-Based Approach
**Decision**: Use JSON-based SVG templates with placeholder replacement rather than programmatic SVG construction.

**Rationale**:
- Easier to author and modify city styles
- Non-programmers can contribute new cities
- Visual accuracy easier to achieve
- Separates data from logic

**Trade-offs**: Less flexible than programmatic generation, requires template maintenance

### 10 Iconic Cities
**Decision**: Start with 10 carefully selected cities representing diverse global street sign styles.

**Rationale**:
- Provides variety without overwhelming users
- Covers major design patterns (minimalist, ornate, bilingual, color-focused)
- Achievable scope for MVP
- Can expand based on user demand

**Cities**: Paris, London, New York, Amsterdam, Berlin, Barcelona, Tokyo, Rome, Vienna, Brussels

### URL-Based Sharing
**Decision**: Use URL query parameters for sharing designs rather than user accounts or saved states.

**Rationale**:
- Zero friction for sharing
- No authentication required
- Stateless application architecture
- Privacy-friendly (no data storage)

**Trade-offs**: No design history, limited to URL length constraints

### Export Formats
**Decision**: Support both SVG (scalable vector) and PNG (1000px raster) downloads.

**Rationale**:
- SVG for professional printing and editing
- PNG for easy sharing and direct use
- 1000px provides good quality for most use cases
- Both formats achievable client-side

## Project Architecture

### Data Layer
- `/data/city_styles.json` - City style definitions (colors, fonts, dimensions)
- `/data/svg_templates.json` - SVG markup templates with placeholders
- `/python/utils/data_loader.py` - Utilities to load and serve data

### Backend (Flask)
- `app.py` - Simple route definitions
- `/api/city-styles` - JSON endpoint for city style data
- `/api/svg-templates` - JSON endpoint for SVG templates
- `/` - Main application page

### Frontend
- `/templates/index.html` - Main UI with city selector, inputs, preview, actions
- `/static/js/street-sign-generator.js` - Client-side SVG generation, preview updates, exports
- `/static/css/main.css` - Compiled Tailwind CSS (design system)

### Processing Flow
1. User loads page → Fetches city styles and templates via API
2. User selects city → Updates preview with city's template and placeholders
3. User types text → Real-time SVG regeneration and preview update
4. User downloads → Client-side conversion to SVG/PNG file

## Domain Context

### Street Sign Authenticity
Each city style is based on actual street sign designs used in that city. Visual accuracy is important for the "wall art" use case - users want signs that look like they could be real.

### Terminology Variations
- Paris: "Rue" (street), "Arrondissement" (district)
- London: "Street", "Borough"
- New York: "Street" or "Avenue", no district
- Each city uses culturally appropriate terminology

### Aspect Ratios
Real street signs have varying proportions:
- Horizontal signs: Paris, London (4:1 to 3.5:1)
- Square-ish signs: Some European cities
- Vertical signs: Rare, but some Asian cities

Aspect ratio data is stored per-city and used for PNG export sizing.

## Important Constraints

### No Backend Processing
Per architecture decision, all SVG generation and file creation must happen client-side. The Flask backend only serves static data via API.

### Browser Compatibility
Must work in Chrome, Firefox, Safari, and Edge (latest versions) without polyfills or special handling. Target ES6+ JavaScript.

### Mobile Support
UI must be usable on mobile devices with minimum 320px width. Preview must scale appropriately, controls must be touch-friendly.

### Character Limits
Each city style defines max_length for street and district fields to prevent text overflow in the sign design. Limits enforced via JavaScript.

### Performance Target
Real-time preview updates must complete within 100ms of user input. Use debouncing if necessary but prioritize responsiveness.

## See Also

- `/openspec/specs/architecture/spec.md` - Flask architecture patterns and conventions
- `/openspec/specs/styling/spec.md` - Complete Tailwind design system specification
- `/openspec/changes/initialize-street-sign-generator/` - Full initialization proposal and implementation plan
- `/project-brief/PROJECT_BRIEF.md` - Original project requirements and user flows
