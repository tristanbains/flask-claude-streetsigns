# Project Brief: Street Sign Generator

## 1. Project Overview

**Purpose:** Enable street sign enthusiasts to create custom, city-authentic street sign designs for wall art by selecting from iconic international street sign styles and personalizing them with their own street names.

**Target User:** Street sign enthusiasts and casual users who want to create personalized wall art featuring authentic street sign designs from famous cities around the world.

**Core Value:** Users can generate print-ready, authentic-looking street signs from 10 different iconic cities with real-time preview and download capabilities, all processed instantly in their browser.

## 2. Core Features

- **City Style Selection:** Choose from 10 predefined street sign styles representing iconic cities (Paris, Berlin, London, Amsterdam, New York, Barcelona, Tokyo, Rome, Vienna, Brussels)
- **Text Customization:** Input custom street name and optional area/borough/district information specific to each city's format
- **Random Generator:** Generate randomized street sign with placeholder text for the selected city style
- **Real-Time Preview:** See live preview updates as text is entered or style is changed
- **Download Options:** Export designs as SVG or PNG (1000px width, proportional height) for printing
- **URL Sharing:** Share specific configurations via URL parameters for easy reproduction

## 3. User Flows

**Main User Flow:**
1. User lands on homepage and sees a prominent street sign preview area in the center with default city style (Paris) showing placeholder text "Rue de Rivoli"
2. User sees a city style selector (dropdown or visual grid) displaying all 10 city options with small preview icons
3. User clicks on a different city (e.g., "London") and preview instantly updates to show London street sign style with its placeholder "Baker Street, Westminster"
4. User types their custom street name in the primary text input field and sees the preview update in real-time character-by-character
5. User optionally fills in secondary field (area/borough) if applicable to the selected city style, and preview updates
6. User clicks "Randomize" button and the current city style remains but text fields populate with that city's placeholder text
7. User clicks city selector "Randomize" option and both the city style and text change to a random combination
8. User is satisfied with design and clicks "Download SVG" button, browser downloads the file as "street-sign-[cityname]-[timestamp].svg"
9. User alternatively clicks "Download PNG" button and browser downloads a 1000px-width PNG with proportional height

**Style Exploration Flow:**
1. User lands on homepage and wants to see what different cities look like
2. User clicks "Random Style" button multiple times, each click showing a different city's street sign with its characteristic placeholder
3. User finds an interesting style (e.g., Barcelona) and then customizes the text fields for their personal design
4. User downloads their customized Barcelona-style street sign

**URL Sharing Flow:**
1. User creates a custom design with specific city style and text inputs
2. User copies the URL from browser address bar (contains parameters like `?city=paris&street=Rue%20Example&district=1er`)
3. User shares URL with friend via message or social media
4. Friend clicks URL and sees exact same design configuration loaded automatically
5. Friend can then modify and download their own version

## 4. Data Requirements

**Data File: city_styles.json**
- Purpose: Defines the complete visual specification for each city's street sign style
- Format: JSON
- Structure:
  ```json
  {
    "paris": {
      "name": "Paris",
      "placeholder_street": "Rue de Rivoli",
      "placeholder_district": "1er Arrondissement",
      "aspect_ratio": 4.0,
      "fields": {
        "street": {"required": true, "label": "Street Name", "max_length": 30},
        "district": {"required": false, "label": "Arrondissement", "max_length": 20}
      },
      "svg_components": {
        "background": {"type": "rect", "fill": "#003399", "border": "white"},
        "street_text": {"font": "Arial", "size": 48, "color": "white", "weight": "bold"},
        "district_text": {"font": "Arial", "size": 24, "color": "white", "weight": "normal"}
      }
    },
    "london": {
      "name": "London",
      "placeholder_street": "Baker Street",
      "placeholder_district": "Westminster",
      "aspect_ratio": 3.5,
      "fields": {
        "street": {"required": true, "label": "Street Name", "max_length": 25},
        "district": {"required": false, "label": "Borough", "max_length": 20}
      },
      "svg_components": {
        "background": {"type": "rect", "fill": "white", "border": "black"},
        "street_text": {"font": "Helvetica", "size": 52, "color": "black", "weight": "bold"},
        "district_text": {"font": "Helvetica", "size": 20, "color": "#CC0000", "weight": "bold"}
      }
    }
  }
  ```
- Validation: Each city must have name, both placeholder fields, aspect_ratio (float), fields configuration, and svg_components specification

**Data File: svg_templates.json**
- Purpose: Store base SVG template structures for each city that will be populated with user text
- Format: JSON
- Structure:
  ```json
  {
    "paris": {
      "template": "<svg viewBox='0 0 400 100'><!-- SVG elements with {{street}} and {{district}} placeholders --></svg>",
      "text_positions": {
        "street": {"x": 200, "y": 45, "anchor": "middle"},
        "district": {"x": 200, "y": 75, "anchor": "middle"}
      }
    },
    "london": {
      "template": "<svg viewBox='0 0 350 100'><!-- SVG elements --></svg>",
      "text_positions": {
        "street": {"x": 175, "y": 50, "anchor": "middle"},
        "district": {"x": 175, "y": 85, "anchor": "middle"}
      }
    }
  }
  ```
- Validation: Each city must have valid SVG template string and text_positions object with coordinates

**Proposed City Styles Strategy:**

1. **Paris** - Blue background (French blue #003399), white text, "Rue de [Name]" format, optional arrondissement
2. **London** - White background, black border, black text with red borough name, "Street Name, Borough" format
3. **New York** - Green background with white text, all caps, "E/W [NUMBER] ST" format
4. **Amsterdam** - Blue enamel look, white text, simple sans-serif, "Straatnaam" format
5. **Berlin** - White background, black border, black text, clean sans-serif, "Straßenname" format
6. **Barcelona** - White background with distinctive tile-like border, black text, "Carrer de [Name]" format
7. **Tokyo** - Green background with white Japanese-style border, bilingual text (romanized), "〇〇 Street" format
8. **Rome** - Marble texture background, black text with gold accents, "Via [Name]" format
9. **Vienna** - White background with ornate border, black text, Gothic-inspired font, "Straßename" format
10. **Brussels** - Bilingual (French/Dutch), white background, black text, two-line format

## 5. Routes & Pages

**Route:** `/`
- Purpose: Main application page with street sign generator interface
- Template: `index.html`
- Key Elements:
  - Large preview area displaying current street sign design (responsive SVG)
  - City style selector (dropdown or grid) with visual previews of each city
  - Text input field for street name (updates preview in real-time)
  - Optional text input field for area/borough/district (visibility depends on selected city)
  - "Random Style" button to change city selection randomly
  - "Random Text" button to populate placeholder text for current city
  - "Download SVG" button triggering client-side SVG file generation
  - "Download PNG" button triggering client-side canvas conversion and download
  - Share button to copy current URL with parameters to clipboard
  - Footer with brief instructions and credit information

## 6. Success Criteria

- [ ] User can select any of 10 city styles and see preview update within 100ms
- [ ] User can type street name and see real-time preview updates with zero perceptible lag
- [ ] Random buttons generate appropriate placeholder text for selected city style immediately
- [ ] Download SVG produces valid, scalable vector file that opens correctly in vector editors and browsers
- [ ] Download PNG produces 1000px-width raster image with correct aspect ratio for selected city style
- [ ] URL parameters correctly encode and decode city selection and text inputs
- [ ] Shared URLs load with exact same configuration when opened in new browser window
- [ ] All processing happens client-side with no server requests after initial page load
- [ ] Application works identically in Chrome, Firefox, Safari, and Edge browsers
- [ ] Preview renders correctly on mobile devices (320px width minimum)

## 7. Out of Scope (V1)

- User accounts or saved designs history
- Custom style creation (user-defined colors, fonts, layouts)
- Font file uploads or custom typography
- Social media direct sharing integrations
- Print ordering or commercial printing partnerships
- Multi-language interface (UI remains in English)
- Batch generation of multiple signs at once
- Advanced SVG editing tools (rotation, effects, filters)
- Sign dimension customization (locked to city-authentic proportions)
- Non-Roman alphabet city styles (Cyrillic, Arabic, Asian scripts)
- Street sign photo upload for style matching
- Community gallery or design sharing platform
- Email delivery of generated designs
- Watermarking or attribution on downloaded files
