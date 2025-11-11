/**
 * Street Sign Generator - Client-side JavaScript
 * Handles SVG generation, preview updates, downloads, and URL parameter management
 */

// Module-level data storage
let cityStyles = {};
let svgTemplates = {};
let currentCity = 'paris';

// DOM element references
const elements = {
    svgContainer: null,
    streetInput: null,
    postcodeInput: null,
    districtInput: null,
    streetLabel: null,
    postcodeLabel: null,
    districtLabel: null,
    postcodeWrapper: null,
    cityButtons: null,
    randomTextBtn: null,
    randomStyleBtn: null,
    downloadSvgBtn: null,
    downloadPngBtn: null
};

/**
 * Initialize the application on DOM load
 */
document.addEventListener('DOMContentLoaded', async () => {
    initializeElements();
    await fetchData();
    loadFromURLParams();
    attachEventListeners();
});

/**
 * Initialize DOM element references
 */
function initializeElements() {
    elements.svgContainer = document.getElementById('index--preview--svg-container');
    elements.streetInput = document.getElementById('index--text-inputs--street');
    elements.postcodeInput = document.getElementById('index--text-inputs--postcode');
    elements.districtInput = document.getElementById('index--text-inputs--district');
    elements.streetLabel = document.getElementById('index--text-inputs--street-label');
    elements.postcodeLabel = document.getElementById('index--text-inputs--postcode-label');
    elements.districtLabel = document.getElementById('index--text-inputs--district-label');
    elements.postcodeWrapper = document.getElementById('index--text-inputs--postcode-wrapper');
    elements.cityButtons = document.querySelectorAll('.city-btn');
    elements.randomTextBtn = document.getElementById('index--actions--random-text');
    elements.randomStyleBtn = document.getElementById('index--actions--random-style');
    elements.downloadSvgBtn = document.getElementById('index--actions--download-svg');
    elements.downloadPngBtn = document.getElementById('index--actions--download-png');
}

/**
 * Fetch city styles and SVG templates from API
 */
async function fetchData() {
    try {
        const [stylesResponse, templatesResponse] = await Promise.all([
            fetch('/api/city-styles'),
            fetch('/api/svg-templates')
        ]);

        cityStyles = await stylesResponse.json();
        svgTemplates = await templatesResponse.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        elements.svgContainer.innerHTML = '<div class="text-red-500">Error loading city data</div>';
    }
}

/**
 * Calculate dynamic SVG width based on text length and city style
 * @param {string} cityId - City identifier
 * @param {string} streetText - Street name text
 * @returns {number} Calculated width in pixels
 */
function calculateSVGWidth(cityId, streetText) {
    const style = cityStyles[cityId];
    const baseWidth = 200;
    const charCount = streetText.length || style.placeholder_street.length;

    // Adjust scaling based on font size
    const fontSize = style.svg_components.street_text.size;
    const scalingFactor = fontSize / 3; // Approximately 17px per character for 52px font

    const calculatedWidth = baseWidth + (charCount * scalingFactor);

    // Apply constraints
    const minWidth = 300;
    const maxWidth = 800;

    return Math.max(minWidth, Math.min(maxWidth, Math.round(calculatedWidth)));
}

/**
 * Measure text width using Canvas API
 * @param {string} text - Text to measure
 * @param {string} font - Font specification (e.g., "bold 52px Arial")
 * @returns {number} Text width in pixels
 */
function measureTextWidth(text, font) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    context.font = font;
    return context.measureText(text).width;
}

/**
 * Layout London street sign with intelligent text positioning
 * @param {string} streetText - Street name text
 * @param {string} postcodeText - Postcode text
 * @param {number} signWidth - Width of the sign
 * @returns {object} Layout information with text lines and positions
 */
function layoutLondonText(streetText, postcodeText, signWidth) {
    const style = cityStyles['london'];
    const streetFontSize = style.svg_components.street_text.size;
    const postcodeFontSize = style.svg_components.postcode_text.size;

    const streetFont = `bold ${streetFontSize}px Arial, sans-serif`;
    const postcodeFont = `bold ${postcodeFontSize}px Arial, sans-serif`;

    const leftMargin = 20;
    const rightMargin = 20;
    const minimumGap = 15; // Minimum space between street text and postcode

    const postcodeWidth = postcodeText ? measureTextWidth(postcodeText, postcodeFont) : 0;
    const streetTextWidth = measureTextWidth(streetText, streetFont);

    // Calculate available width for street text
    const gapWidth = postcodeText ? minimumGap : 0;
    const availableWidth = signWidth - leftMargin - rightMargin - postcodeWidth - gapWidth;

    const layout = {
        lines: [],
        postcodeX: signWidth - rightMargin,
        postcodeY: 40,
        needsMultiLine: false,
        totalHeight: 100
    };

    // Calculate vertical center for text positioning
    // Upper section goes from y=10 (top border) to separatorY (totalHeight - 35)
    const upperSectionHeight = layout.totalHeight - 35 - 10; // Space between top border and separator
    const centerY = 10 + (upperSectionHeight / 2); // Center point of upper section

    // Check if street text fits on one line
    if (streetTextWidth <= availableWidth) {
        // Single line layout - center vertically
        layout.lines.push({
            text: streetText,
            x: leftMargin,
            y: centerY,
            fontSize: streetFontSize
        });
        layout.postcodeY = centerY;
        layout.needsMultiLine = false;
    } else {
        // Multi-line layout needed
        layout.needsMultiLine = true;

        const words = streetText.split(' ');
        const lines = [];
        let currentLine = '';

        // Build lines by adding words until they don't fit
        for (let i = 0; i < words.length; i++) {
            const testLine = currentLine + (currentLine ? ' ' : '') + words[i];
            const testWidth = measureTextWidth(testLine, streetFont);

            if (testWidth <= availableWidth) {
                // Fits on current line - add it
                currentLine = testLine;
            } else {
                // Doesn't fit - push current line (if any) and start new line
                if (currentLine) {
                    lines.push(currentLine);
                }
                currentLine = words[i];
            }
        }

        // Add remaining text
        if (currentLine) {
            lines.push(currentLine);
        }

        // Limit to 3 lines maximum
        if (lines.length > 3) {
            lines[2] = lines.slice(2).join(' ');
            lines.length = 3;
        }

        // Position each line - center the text block vertically
        const lineHeight = streetFontSize * 1.1;
        const totalTextHeight = lines.length * lineHeight;

        // Adjust total sign height if text block is too tall
        const minUpperSection = totalTextHeight + 20; // Text + padding
        if (minUpperSection > upperSectionHeight) {
            layout.totalHeight = minUpperSection + 45; // Add space for separator and district
        }

        // Recalculate center based on potentially adjusted height
        const finalUpperHeight = layout.totalHeight - 35 - 10;
        const textBlockCenter = 10 + (finalUpperHeight / 2);

        // Start Y positions text block so it's vertically centered
        const startY = textBlockCenter - (totalTextHeight / 2) + (lineHeight / 2);

        lines.forEach((line, index) => {
            layout.lines.push({
                text: line,
                x: leftMargin,
                y: startY + (index * lineHeight),
                fontSize: streetFontSize
            });
        });

        // Position postcode on the last line
        layout.postcodeY = startY + ((lines.length - 1) * lineHeight);
    }

    return layout;
}

/**
 * Generate London street sign with intelligent positioning
 * @param {string} streetText - Street name text
 * @param {string} postcodeText - Postcode text
 * @param {string} districtText - District text
 * @param {number} signWidth - Width of the sign
 * @param {function} escapeXML - XML escape function
 * @returns {string} Complete SVG markup
 */
function generateLondonSVG(streetText, postcodeText, districtText, signWidth, escapeXML) {
    const style = cityStyles['london'];

    // Get intelligent layout
    const layout = layoutLondonText(streetText, postcodeText, signWidth);

    const signHeight = layout.totalHeight;
    const separatorY = signHeight - 35;
    const districtY = signHeight - 15;

    // Build SVG with dynamically positioned elements
    let svg = `<svg viewBox='0 0 ${signWidth} ${signHeight}' xmlns='http://www.w3.org/2000/svg'>`;

    // Background rectangle
    svg += `<rect x='0' y='0' width='${signWidth}' height='${signHeight}' fill='#FFFFFF' stroke='#000000' stroke-width='4'/>`;

    // Horizontal separator line
    svg += `<line x1='10' y1='${separatorY}' x2='${signWidth - 10}' y2='${separatorY}' stroke='#000000' stroke-width='2'/>`;

    // Street name text (one or more lines)
    layout.lines.forEach(line => {
        svg += `<text x='${line.x}' y='${line.y}' font-family='Arial, sans-serif' font-size='${line.fontSize}' font-weight='bold' fill='#000000' text-anchor='start' dominant-baseline='middle'>${escapeXML(line.text)}</text>`;
    });

    // Postcode text (right-aligned on last line)
    if (postcodeText) {
        svg += `<text x='${layout.postcodeX}' y='${layout.postcodeY}' font-family='Arial, sans-serif' font-size='${style.svg_components.postcode_text.size}' font-weight='bold' fill='#CC0000' text-anchor='end' dominant-baseline='middle'>${escapeXML(postcodeText)}</text>`;
    }

    // District text at bottom
    const districtDisplay = districtText ? escapeXML(districtText.toUpperCase()) : '';
    if (districtDisplay) {
        svg += `<text x='${signWidth / 2}' y='${districtY}' font-family='Arial, sans-serif' font-size='${style.svg_components.district_text.size}' font-weight='bold' fill='#CC0000' text-anchor='middle'>${districtDisplay}</text>`;
    }

    svg += `</svg>`;

    return svg;
}

/**
 * Generate SVG from template with user text
 * @param {string} cityId - City identifier
 * @param {string} streetText - Street name text
 * @param {string} districtText - District/area text (or postcode for London)
 * @param {string} postcodeText - Postcode text (for London)
 * @returns {string} Complete SVG markup
 */
function generateSVG(cityId, streetText, districtText, postcodeText = '') {
    const template = svgTemplates[cityId];
    if (!template) return '';

    // Escape special characters for SVG/XML
    const escapeXML = (str) => {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    };

    // Handle text transformation (e.g., uppercase for New York)
    const style = cityStyles[cityId];
    let processedStreet = streetText;
    if (style.svg_components.street_text.transform === 'uppercase') {
        processedStreet = streetText.toUpperCase();
    }

    // Calculate dynamic width
    const dynamicWidth = calculateSVGWidth(cityId, streetText);

    // Special handling for London with intelligent multi-line layout
    if (cityId === 'london') {
        return generateLondonSVG(processedStreet, postcodeText || '', districtText, dynamicWidth, escapeXML);
    }

    // Replace placeholders with actual text
    let svg = template.template
        .replace(/\{\{street\}\}/g, escapeXML(processedStreet))
        .replace(/\{\{postcode\}\}/g, escapeXML(postcodeText))
        .replace(/\{\{district\}\}/g, escapeXML(districtText));

    // Parse and modify SVG for dynamic width
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svg, 'image/svg+xml');
    const svgElement = svgDoc.querySelector('svg');

    if (svgElement) {
        // Get original viewBox
        const viewBox = svgElement.getAttribute('viewBox').split(' ');
        const originalWidth = parseFloat(viewBox[2]);
        const height = parseFloat(viewBox[3]);

        // Update viewBox width
        viewBox[2] = dynamicWidth;
        svgElement.setAttribute('viewBox', viewBox.join(' '));

        // Calculate center position for text elements
        const centerX = dynamicWidth / 2;

        // Update rect width
        const rects = svgElement.querySelectorAll('rect');
        rects.forEach(rect => {
            const rectWidth = parseFloat(rect.getAttribute('width'));
            if (rectWidth === originalWidth) {
                rect.setAttribute('width', dynamicWidth);
            }
        });

        // Update line elements (for London horizontal separator)
        const lines = svgElement.querySelectorAll('line');
        lines.forEach(line => {
            const x2 = parseFloat(line.getAttribute('x2'));
            if (Math.abs(x2 - originalWidth + 10) < 1) {
                line.setAttribute('x2', dynamicWidth - 10);
            }
        });

        // Update text element x positions
        const texts = svgElement.querySelectorAll('text');
        texts.forEach(text => {
            const anchor = text.getAttribute('text-anchor');
            if (anchor === 'middle') {
                text.setAttribute('x', centerX);
            } else if (anchor === 'end') {
                // For right-aligned text (like London postcode)
                const originalX = parseFloat(text.getAttribute('x'));
                if (Math.abs(originalX - originalWidth + 20) < 10) {
                    text.setAttribute('x', dynamicWidth - 20);
                }
            }
        });

        // Serialize back to string
        const serializer = new XMLSerializer();
        svg = serializer.serializeToString(svgElement);
    }

    return svg;
}

/**
 * Update the SVG preview with current configuration
 */
function updatePreview() {
    const streetText = elements.streetInput.value || cityStyles[currentCity].placeholder_street;
    const postcodeText = elements.postcodeInput.value || (cityStyles[currentCity].placeholder_postcode || '');
    const districtText = elements.districtInput.value || cityStyles[currentCity].placeholder_district;

    const svg = generateSVG(currentCity, streetText, districtText, postcodeText);
    elements.svgContainer.innerHTML = svg;

    // Update URL parameters
    updateURLParams(currentCity, elements.streetInput.value, elements.postcodeInput.value, elements.districtInput.value);
}

/**
 * Update input field labels and limits based on selected city
 * @param {string} cityId - City identifier
 */
function updateInputLabels(cityId) {
    const style = cityStyles[cityId];

    // Update street field
    elements.streetLabel.textContent = style.fields.street.label;

    // Update postcode field if it exists
    if (style.fields.postcode) {
        elements.postcodeLabel.innerHTML = `${style.fields.postcode.label} <span class="text-gray-500 text-sm">(optional)</span>`;
    }

    // Update district field
    const districtLabel = style.fields.district.label;
    const isRequired = style.fields.district.required;
    elements.districtLabel.innerHTML = `${districtLabel} ${isRequired ? '' : '<span class="text-gray-500 text-sm">(optional)</span>'}`;
}

/**
 * Update field visibility based on selected city
 * @param {string} cityId - City identifier
 */
function updateFieldVisibility(cityId) {
    const style = cityStyles[cityId];

    // Show postcode field only for cities that have it (currently only London)
    if (style.fields.postcode) {
        elements.postcodeWrapper.style.display = 'block';
    } else {
        elements.postcodeWrapper.style.display = 'none';
        elements.postcodeInput.value = '';
    }
}

/**
 * Set active city and update UI
 * @param {string} cityId - City identifier
 */
function setActiveCity(cityId) {
    currentCity = cityId;

    // Update button styles
    elements.cityButtons.forEach(btn => {
        if (btn.dataset.city === cityId) {
            btn.className = 'city-btn inline-flex items-center justify-center rounded-full font-medium px-4 py-3 transition duration-150 bg-gray-900 text-white hover:bg-gray-700';
        } else {
            btn.className = 'city-btn inline-flex items-center justify-center rounded-full font-medium px-4 py-3 transition duration-150 bg-gray-100 text-gray-700 hover:bg-gray-200';
        }
    });

    // Update field visibility
    updateFieldVisibility(cityId);

    // Update input labels and limits
    updateInputLabels(cityId);

    // Update preview
    updatePreview();
}

/**
 * Populate input fields with placeholder text for current city
 */
function populatePlaceholderText() {
    const style = cityStyles[currentCity];
    elements.streetInput.value = style.placeholder_street;
    elements.postcodeInput.value = style.placeholder_postcode || '';
    elements.districtInput.value = style.placeholder_district;
    updatePreview();
}

/**
 * Select a random city and populate with its placeholder text
 */
function randomizeStyle() {
    const cityIds = Object.keys(cityStyles);
    const randomCity = cityIds[Math.floor(Math.random() * cityIds.length)];
    setActiveCity(randomCity);
    populatePlaceholderText();
}

/**
 * Download current SVG as a file
 */
function downloadSVG() {
    const streetText = elements.streetInput.value || cityStyles[currentCity].placeholder_street;
    const postcodeText = elements.postcodeInput.value || (cityStyles[currentCity].placeholder_postcode || '');
    const districtText = elements.districtInput.value || cityStyles[currentCity].placeholder_district;
    const svg = generateSVG(currentCity, streetText, districtText, postcodeText);

    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const timestamp = new Date().getTime();
    const filename = `street-sign-${currentCity}-${timestamp}.svg`;

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
}

/**
 * Download current SVG as PNG image
 */
function downloadPNG() {
    const streetText = elements.streetInput.value || cityStyles[currentCity].placeholder_street;
    const postcodeText = elements.postcodeInput.value || (cityStyles[currentCity].placeholder_postcode || '');
    const districtText = elements.districtInput.value || cityStyles[currentCity].placeholder_district;
    const svg = generateSVG(currentCity, streetText, districtText, postcodeText);

    // Parse SVG to get actual dimensions
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svg, 'image/svg+xml');
    const svgElement = svgDoc.querySelector('svg');
    const viewBox = svgElement.getAttribute('viewBox').split(' ');
    const svgWidth = parseFloat(viewBox[2]);
    const svgHeight = parseFloat(viewBox[3]);

    // Calculate PNG dimensions maintaining 1000px target width
    const width = 1000;
    const height = Math.round((width / svgWidth) * svgHeight);

    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Create image from SVG
    const img = new Image();
    const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);

        canvas.toBlob((blob) => {
            const pngUrl = URL.createObjectURL(blob);
            const timestamp = new Date().getTime();
            const filename = `street-sign-${currentCity}-${timestamp}.png`;

            const link = document.createElement('a');
            link.href = pngUrl;
            link.download = filename;
            link.click();

            URL.revokeObjectURL(pngUrl);
        });
    };

    img.src = url;
}

/**
 * Update URL parameters with current configuration
 * @param {string} cityId - City identifier
 * @param {string} street - Street text
 * @param {string} postcode - Postcode text
 * @param {string} district - District text
 */
function updateURLParams(cityId, street, postcode, district) {
    const params = new URLSearchParams();
    params.set('city', cityId);
    if (street) params.set('street', street);
    if (postcode) params.set('postcode', postcode);
    if (district) params.set('district', district);

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
}

/**
 * Load configuration from URL parameters on page load
 */
function loadFromURLParams() {
    const params = new URLSearchParams(window.location.search);
    const city = params.get('city');
    const street = params.get('street');
    const postcode = params.get('postcode');
    const district = params.get('district');

    if (city && cityStyles[city]) {
        currentCity = city;
    }

    setActiveCity(currentCity);

    if (street) {
        elements.streetInput.value = street;
    } else {
        elements.streetInput.value = cityStyles[currentCity].placeholder_street;
    }

    if (postcode) {
        elements.postcodeInput.value = postcode;
    } else {
        elements.postcodeInput.value = cityStyles[currentCity].placeholder_postcode || '';
    }

    if (district) {
        elements.districtInput.value = district;
    } else {
        elements.districtInput.value = cityStyles[currentCity].placeholder_district;
    }

    updatePreview();
}

/**
 * Attach event listeners to UI elements
 */
function attachEventListeners() {
    // City selector buttons
    elements.cityButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveCity(btn.dataset.city);
        });
    });

    // Text input handlers with debouncing
    let inputTimeout;
    const handleInput = () => {
        clearTimeout(inputTimeout);
        inputTimeout = setTimeout(() => {
            updatePreview();
        }, 50);
    };

    elements.streetInput.addEventListener('input', handleInput);
    elements.postcodeInput.addEventListener('input', handleInput);
    elements.districtInput.addEventListener('input', handleInput);

    // Action buttons
    elements.randomTextBtn.addEventListener('click', populatePlaceholderText);
    elements.randomStyleBtn.addEventListener('click', randomizeStyle);
    elements.downloadSvgBtn.addEventListener('click', downloadSVG);
    elements.downloadPngBtn.addEventListener('click', downloadPNG);
}
