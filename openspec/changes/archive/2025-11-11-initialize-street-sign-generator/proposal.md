# Proposal: Initialize Street Sign Generator

## Overview

Transform the Flask scaffold into a fully functional Street Sign Generator application that enables users to create custom, city-authentic street sign designs for wall art. This initialization implements the complete feature set defined in `/project-brief/PROJECT_BRIEF.md`, including 10 iconic city styles, real-time preview, customization options, and download capabilities.

## Motivation

This is the initialization proposal for the Street Sign Generator project. The scaffold currently contains only template architecture and styling specifications. This change implements the core application that:

1. **Enables street sign enthusiasts** to create personalized wall art with authentic city styles
2. **Provides instant gratification** through client-side processing with no server dependencies
3. **Offers professional output** with SVG and PNG export options suitable for printing
4. **Supports exploration** through randomization and URL sharing features

## Change Type

- **Initialization**: First implementation transforming scaffold into functional application
- **Scope**: Full-stack implementation including data structures, backend logic, frontend UI, and client-side generation

## Impact

### What Changes
- Project documentation (`README.md`, `CLAUDE.md`, `openspec/project.md`) updated from scaffold state to project-specific context
- New data files defining 10 city street sign styles and SVG templates
- Backend route handlers for serving main application and providing style data API
- Frontend UI with city selector, text inputs, preview area, and action buttons
- Client-side JavaScript for real-time SVG generation, preview updates, and file downloads
- URL parameter handling for shareable configurations

### What Stays the Same
- Architecture spec (Flask patterns, file organization, configuration management)
- Styling spec (Tailwind design system, component styles)
- Build pipeline (Make commands, Tailwind CSS compilation, uv package management)
- Project structure (`/python/`, `/templates/`, `/static/`, `/data/` directories)

## Dependencies

- No external dependencies on other changes (first proposal)
- Builds upon existing architecture and styling specifications
- Requires no additional Python packages beyond scaffold defaults (Flask, PyYAML)

## Related Changes

None (initialization proposal)

## Risks and Mitigations

### Risk: SVG generation complexity across 10 diverse city styles
**Mitigation**: Use template-based approach with placeholders, start with 3-4 well-tested styles, expand after validation

### Risk: Client-side performance with real-time preview updates
**Mitigation**: Debounce text input handlers, optimize SVG DOM manipulation, test on lower-end devices

### Risk: Cross-browser compatibility for SVG rendering and downloads
**Mitigation**: Test in Chrome, Firefox, Safari, Edge; use standard Web APIs (Blob, URL.createObjectURL)

## Success Criteria

- [ ] Application loads with default Paris style and placeholder text
- [ ] User can select any of 10 city styles and see preview update within 100ms
- [ ] Real-time text input updates preview with no perceptible lag
- [ ] Random buttons generate appropriate city-specific placeholder text
- [ ] Download SVG produces valid vector file that opens in browsers and editors
- [ ] Download PNG produces 1000px-width raster with correct aspect ratio
- [ ] URL parameters correctly encode/decode configurations
- [ ] Shared URLs reproduce exact design when opened
- [ ] All processing happens client-side (no API calls after page load)
- [ ] Works on Chrome, Firefox, Safari, Edge and mobile devices (320px+ width)
