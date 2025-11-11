# Design Document: London Street Sign Fix and Character Limit Removal

## Context

This change addresses two distinct but related issues:
1. **Visual Inaccuracy**: The London street sign design doesn't match authentic Westminster street signs
2. **UX Limitation**: Character limits prevent users from entering legitimate long street/district names

## Design Decisions

### 1. London Street Sign Layout

**Problem**: Current design centers all text (street, postcode, district) vertically, which doesn't match real London signs.

**Real London Signs** (Westminster style):
```
┌─────────────────────────────┐
│ OXFORD STREET          W1   │  ← Street left/center, postcode red upper-right
├─────────────────────────────┤
│    CITY OF WESTMINSTER      │  ← District in red at bottom
└─────────────────────────────┘
```

**Solution**:
- Redesign SVG template to position postcode in upper-right corner
- Keep street name centered or left-aligned (depending on length)
- District text at bottom with "CITY OF" prefix pattern
- Both postcode and district in red (#CC0000)

**SVG Implementation**:
```svg
<svg viewBox='0 0 350 100' xmlns='http://www.w3.org/2000/svg'>
  <!-- White background with black border -->
  <rect x='0' y='0' width='350' height='100' fill='#FFFFFF' stroke='#000000' stroke-width='4'/>

  <!-- Horizontal separator line -->
  <line x1='10' y1='65' x2='340' y2='65' stroke='#000000' stroke-width='2'/>

  <!-- Street name (black, left-aligned or centered) -->
  <text x='20' y='40' font-family='Arial, sans-serif' font-size='52' font-weight='bold' fill='#000000'>{{street}}</text>

  <!-- Postcode (red, upper-right) -->
  <text x='310' y='40' font-family='Arial, sans-serif' font-size='40' font-weight='bold' fill='#CC0000' text-anchor='end'>{{postcode}}</text>

  <!-- District (red, bottom center with "CITY OF" prefix) -->
  <text x='175' y='85' font-family='Arial, sans-serif' font-size='16' font-weight='bold' fill='#CC0000' text-anchor='middle'>CITY OF {{district}}</text>
</svg>
```

**Trade-offs**:
- ✅ Pro: Matches authentic Westminster signs
- ✅ Pro: More professional and recognizable
- ⚠️ Con: Requires careful positioning to avoid overlap with long street names
- ⚠️ Con: May need to adjust postcode position dynamically if street name is very long

### 2. Character Limit Removal

**Problem**: Fixed character limits (e.g., 25 chars for street, 20 for district) are arbitrary and prevent legitimate use cases like:
- "Grand-Place / Grote Markt" (Brussels - bilingual, 27 chars)
- "Unter den Linden" (Berlin - already 16 chars, but longer variants exist)
- "City of Westminster" vs "Royal Borough of Kensington and Chelsea" (district names vary widely)

**Solution**: Remove all character limits and implement dynamic text fitting.

**Text Fitting Strategy**:

```javascript
function fitTextToSign(text, maxWidth, baseFontSize) {
  // Calculate approximate text width
  const estimatedWidth = text.length * baseFontSize * 0.6; // 0.6 is avg char width ratio

  if (estimatedWidth <= maxWidth) {
    // Text fits at base size
    return { fontSize: baseFontSize, svgWidth: defaultWidth };
  } else {
    // Try scaling font down (min 60% of original)
    const scaleFactor = Math.max(0.6, maxWidth / estimatedWidth);
    const scaledFontSize = baseFontSize * scaleFactor;

    if (scaledFontSize >= baseFontSize * 0.6) {
      // Font scaling is sufficient
      return { fontSize: scaledFontSize, svgWidth: defaultWidth };
    } else {
      // Need to expand SVG width
      const expandedWidth = Math.min(800, estimatedWidth / 0.6);
      return { fontSize: baseFontSize * 0.6, svgWidth: expandedWidth };
    }
  }
}
```

**Fitting Parameters**:
- **Minimum font scale**: 60% of original (maintains readability)
- **Maximum SVG width**: 800px (prevents extreme aspect ratios)
- **Minimum SVG width**: 300px (prevents overly narrow signs)
- **Character width ratio**: ~0.6 (approximation for Arial/sans-serif fonts)

**Trade-offs**:
- ✅ Pro: Users can enter any text length
- ✅ Pro: More flexible and user-friendly
- ✅ Pro: Handles bilingual/long authentic names
- ⚠️ Con: Very long text (100+ chars) will be small but readable
- ⚠️ Con: Requires careful testing to ensure visual quality
- ⚠️ Con: May need fine-tuning per city (different fonts have different widths)

### 3. Data Model Changes

**Removing `max_length`**:

Before:
```json
"fields": {
  "street": {
    "required": true,
    "label": "Street Name",
    "max_length": 25  ← Remove this
  }
}
```

After:
```json
"fields": {
  "street": {
    "required": true,
    "label": "Street Name"
  }
}
```

**Rationale**:
- Character limits were client-side only (no server-side enforcement)
- Limits were arbitrary and not based on visual testing
- Dynamic fitting is a better solution than hard limits
- Simplifies data model

### 4. UI Changes

**Remove Character Counters**:

Before:
```html
<input id="street-input" maxlength="25">
<span class="text-gray-500">0/<span id="street-max">25</span></span>
```

After:
```html
<input id="street-input">
```

**Rationale**:
- Character counters implied a hard limit
- Removing them reduces visual clutter
- Users can see the result in real-time preview

## Implementation Phases

### Phase 1: Data Layer (Low Risk)
1. Remove `max_length` from JSON files
2. Update London colors to red for postcode/district
3. Update London SVG template layout

**Risk**: Low - JSON changes only affect client rendering

### Phase 2: UI Layer (Low Risk)
1. Remove `maxLength` attribute setting
2. Remove character counter display

**Risk**: Low - removing restrictions, not adding complexity

### Phase 3: SVG Generation (Medium Risk)
1. Implement dynamic width calculation
2. Implement font size scaling
3. Update London postcode positioning logic

**Risk**: Medium - requires testing with many text length variations

### Phase 4: Testing (Critical)
1. Test London layout matches authentic signs
2. Test text fitting with 5-10, 20-30, 50-100, 100+ character inputs
3. Cross-browser testing
4. Performance testing

**Risk**: Medium - visual quality and performance must be validated

## Success Metrics

1. **Visual Accuracy**: London signs match Westminster style (verified by visual comparison)
2. **Text Fitting**: 100+ character street names render legibly without errors
3. **Performance**: Preview updates within 100ms for any text length
4. **Cross-Browser**: Identical rendering in Chrome, Firefox, Safari, Edge
5. **Download Quality**: SVG and PNG exports maintain quality with long text

## Rollback Plan

If issues arise:
1. Revert JSON changes (restore `max_length` values)
2. Revert JavaScript changes (restore `maxLength` and counters)
3. Revert London SVG template to previous centered layout

All changes are frontend-only, so rollback is immediate with no data loss.

## Future Enhancements

1. **Advanced Text Wrapping**: Multi-line support for very long names
2. **Smart Hyphenation**: Break long words at natural points
3. **Font Detection**: Use canvas measureText() for precise width calculation instead of estimation
4. **Per-City Tuning**: Different scaling factors for different font families (serif vs sans-serif)
5. **User Control**: Optional "compact mode" toggle for manual font size override
