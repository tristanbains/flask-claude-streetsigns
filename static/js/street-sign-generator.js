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
    districtInput: null,
    streetLabel: null,
    districtLabel: null,
    streetCounter: null,
    districtCounter: null,
    streetMax: null,
    districtMax: null,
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
    elements.districtInput = document.getElementById('index--text-inputs--district');
    elements.streetLabel = document.getElementById('index--text-inputs--street-label');
    elements.districtLabel = document.getElementById('index--text-inputs--district-label');
    elements.streetCounter = document.getElementById('index--text-inputs--street-counter');
    elements.districtCounter = document.getElementById('index--text-inputs--district-counter');
    elements.streetMax = document.getElementById('index--text-inputs--street-max');
    elements.districtMax = document.getElementById('index--text-inputs--district-max');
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
 * Generate SVG from template with user text
 * @param {string} cityId - City identifier
 * @param {string} streetText - Street name text
 * @param {string} districtText - District/area text
 * @returns {string} Complete SVG markup
 */
function generateSVG(cityId, streetText, districtText) {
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

    // Replace placeholders with actual text
    let svg = template.template
        .replace(/\{\{street\}\}/g, escapeXML(processedStreet))
        .replace(/\{\{district\}\}/g, escapeXML(districtText));

    return svg;
}

/**
 * Update the SVG preview with current configuration
 */
function updatePreview() {
    const streetText = elements.streetInput.value || cityStyles[currentCity].placeholder_street;
    const districtText = elements.districtInput.value || cityStyles[currentCity].placeholder_district;

    const svg = generateSVG(currentCity, streetText, districtText);
    elements.svgContainer.innerHTML = svg;

    // Update URL parameters
    updateURLParams(currentCity, elements.streetInput.value, elements.districtInput.value);
}

/**
 * Update input field labels and limits based on selected city
 * @param {string} cityId - City identifier
 */
function updateInputLabels(cityId) {
    const style = cityStyles[cityId];

    // Update street field
    elements.streetLabel.textContent = style.fields.street.label;
    elements.streetInput.maxLength = style.fields.street.max_length;
    elements.streetMax.textContent = style.fields.street.max_length;

    // Update district field
    const districtLabel = style.fields.district.label;
    const isRequired = style.fields.district.required;
    elements.districtLabel.innerHTML = `${districtLabel} ${isRequired ? '' : '<span class="text-gray-500 text-sm">(optional)</span>'}`;
    elements.districtInput.maxLength = style.fields.district.max_length;
    elements.districtMax.textContent = style.fields.district.max_length;
}

/**
 * Update character counters for input fields
 */
function updateCharacterCounters() {
    elements.streetCounter.textContent = elements.streetInput.value.length;
    elements.districtCounter.textContent = elements.districtInput.value.length;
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
    elements.districtInput.value = style.placeholder_district;
    updateCharacterCounters();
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
    const svg = generateSVG(
        currentCity,
        elements.streetInput.value || cityStyles[currentCity].placeholder_street,
        elements.districtInput.value || cityStyles[currentCity].placeholder_district
    );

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
    const svg = generateSVG(
        currentCity,
        elements.streetInput.value || cityStyles[currentCity].placeholder_street,
        elements.districtInput.value || cityStyles[currentCity].placeholder_district
    );

    const aspectRatio = cityStyles[currentCity].aspect_ratio;
    const width = 1000;
    const height = Math.round(width / aspectRatio);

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
 * @param {string} district - District text
 */
function updateURLParams(cityId, street, district) {
    const params = new URLSearchParams();
    params.set('city', cityId);
    if (street) params.set('street', street);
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

    if (district) {
        elements.districtInput.value = district;
    } else {
        elements.districtInput.value = cityStyles[currentCity].placeholder_district;
    }

    updateCharacterCounters();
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
            updateCharacterCounters();
            updatePreview();
        }, 50);
    };

    elements.streetInput.addEventListener('input', handleInput);
    elements.districtInput.addEventListener('input', handleInput);

    // Action buttons
    elements.randomTextBtn.addEventListener('click', populatePlaceholderText);
    elements.randomStyleBtn.addEventListener('click', randomizeStyle);
    elements.downloadSvgBtn.addEventListener('click', downloadSVG);
    elements.downloadPngBtn.addEventListener('click', downloadPNG);
}
