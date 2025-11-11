# Project Context

## Purpose

The Street Sign Generator enables street sign enthusiasts to create custom, city-authentic street sign designs for wall art. Users can select from 10 iconic international city styles and personalize them with their own street names, then download print-ready files.

**Problem Solved**: Street sign enthusiasts want personalized wall art featuring authentic city designs but lack tools to easily create professional-quality designs without graphic design skills.

**Value Proposition**: Instant, browser-based generation of authentic street sign designs with real-time preview and print-ready downloads (SVG and PNG).

## Tech Stack

This project uses the Flask scaffold with:
- **Backend:** Python 3.11+ with Flask 3.0
- **Package Management:** uv (Python), npm (Node.js)
- **Frontend:** Tailwind CSS + vanilla JavaScript
- **Build Tools:** Make commands, Tailwind CLI
- **Data Storage:** JSON files (city_styles.json, svg_templates.json)
- **Development Workflow:** OpenSpec for structured changes

### Project-Specific Technologies
- **Client-Side SVG Generation**: JavaScript-based template rendering with placeholder replacement
- **Canvas API**: For PNG export from SVG
- **Blob API**: For client-side file downloads
- **URL Parameters**: For shareable design configurations
- **No Database**: Stateless application with JSON data files

## Pre-Configured Standards

This project follows mandatory specifications:

- **Architecture Spec:** `/openspec/specs/architecture/spec.md` (Flask patterns, file organization, configuration)
- **Styling Spec:** `/openspec/specs/styling/spec.md` (Design system, Tailwind conventions, component styles)

These specs are enforced across all changes and provide consistency.

## Project Conventions

### Code Style
- Use template literals for SVG string manipulation
- Prefer const/let over var in JavaScript
- Use arrow functions for callbacks and event handlers
- Add JSDoc comments for exported functions
- Keep functions small and single-purpose

### Testing Strategy
- Manual testing across browsers (Chrome, Firefox, Safari, Edge)
- Manual testing on mobile devices (320px+ width)
- Validate SVG output in vector editors (Illustrator, Inkscape)
- Test PNG export quality at 1000px width
- Verify URL parameter encoding/decoding

### Git Workflow
- Use OpenSpec for all feature additions and changes
- Create proposals before implementation
- Commit messages follow format: "verb: description"
- Update CLAUDE.md after completing major features

### Data Management
- City styles and SVG templates stored as JSON in `/data/`
- Templates use `{{street}}` and `{{district}}` as placeholders
- Each city must include: name, placeholders, aspect_ratio, fields config, svg_components
- Validate JSON syntax before committing

## Domain Context

### Street Sign Authenticity
The application focuses on visual accuracy to real-world street signs. Each city style is researched and designed to match actual signs used in that location. This authenticity is critical for the "wall art" use case.

### City Styles
10 cities selected to represent diverse global design patterns:
- **Paris**: Classic French blue with white serif text
- **London**: White background with black border and red accents
- **New York**: Green background with white sans-serif (American standard)
- **Amsterdam**: Blue enamel aesthetic (Dutch style)
- **Berlin**: Minimalist German design
- **Barcelona**: Spanish tile-inspired border
- **Tokyo**: Japanese-influenced with bilingual capability
- **Rome**: Italian marble texture
- **Vienna**: Austrian ornate styling
- **Brussels**: Belgian bilingual format

### User Personas
1. **Street Sign Enthusiasts**: People who collect or appreciate street sign designs
2. **Gift Givers**: Creating personalized wall art for friends/family
3. **Interior Designers**: Sourcing unique décor elements
4. **Travelers**: Commemorating favorite destinations

### Output Formats
- **SVG**: Scalable vector for professional printing, editing in Illustrator/Inkscape
- **PNG**: 1000px width raster for immediate use, social media sharing, or basic printing

## Important Constraints

### Client-Side Processing Only
All SVG generation, text insertion, and file export must happen in the browser. The Flask backend serves only static data via API endpoints. This constraint enables:
- Zero latency for preview updates
- Offline functionality after initial load
- Simplified deployment (static hosting possible)

### Browser Compatibility
Target modern browsers (Chrome, Firefox, Safari, Edge) with ES6+ JavaScript. No polyfills or IE support required.

### Mobile Responsiveness
UI must work on devices with minimum 320px width. Preview area must scale proportionally, touch interactions must be responsive.

### Performance Requirements
- Preview updates: <100ms from user input to visual update
- City style switching: <100ms to render new template
- File downloads: Instant trigger with no loading delay

### Character Limits
Each city defines maximum character lengths for street and district fields to prevent text overflow. Limits enforced client-side with visual feedback.

### Text Fitting
Long street names must fit within sign boundaries through:
1. Font size reduction (minimum 80% of original)
2. Text truncation with ellipsis if too long
3. Multi-line wrapping where appropriate for city style

## External Dependencies

### None
This application has no external API dependencies, third-party services, or integrations. All functionality is self-contained.

### Future Considerations
Potential integrations that may be proposed later:
- Print-on-demand services for ordering physical signs
- Social media sharing APIs
- Analytics for popular city styles
- User gallery for sharing designs
