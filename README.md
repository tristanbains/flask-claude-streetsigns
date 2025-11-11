# Street Sign Generator

Create custom, city-authentic street sign designs for wall art. Choose from 10 iconic international street sign styles and personalize them with your own street names.

---

## 🎯 Features

- **10 Iconic City Styles** - Paris, London, New York, Amsterdam, Berlin, Barcelona, Tokyo, Rome, Vienna, Brussels
- **Real-Time Preview** - See your design update instantly as you type
- **Custom Text** - Add your street name and optional area/borough/district
- **Random Generator** - Explore different cities and placeholder text
- **Download Options** - Export as SVG (scalable vector) or PNG (1000px wide, print-ready)
- **URL Sharing** - Share your exact design via URL parameters
- **Client-Side Processing** - All generation happens in your browser, no server delays

---

## 🚀 Getting Started

### Prerequisites

1. **Node.js 20.19+**
   ```bash
   node --version
   ```
   Download: https://nodejs.org/

2. **uv (Python package manager)**
   ```bash
   uv --version
   ```
   Install:
   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

### Installation

```bash
# Install dependencies
npm install
uv sync

# Build Tailwind CSS
npm run build

# Start development server
make dev

# Visit http://localhost:5000
```

---

## 📖 How to Use

1. **Select a City Style** - Click on any of the 10 city options to see different street sign styles
2. **Enter Your Text** - Type your custom street name and optional district/area
3. **Preview Updates** - Watch your design change in real-time as you type
4. **Randomize** - Click "Random Text" for placeholder examples or "Random Style" to explore cities
5. **Download** - Click "Download SVG" for scalable vector or "Download PNG" for a print-ready image
6. **Share** - Copy the URL to share your exact design with others

---

## 🏙️ Available City Styles

Each city features authentic styling based on real street signs:

- **Paris** - Classic blue background with white text
- **London** - White with black border and distinctive typography
- **New York** - Green background with white all-caps text
- **Amsterdam** - Blue enamel aesthetic with clean sans-serif
- **Berlin** - Minimalist white background with black text
- **Barcelona** - Tile-like border with traditional formatting
- **Tokyo** - Green with Japanese-inspired elements
- **Rome** - Marble texture with elegant styling
- **Vienna** - Ornate border with Gothic-inspired font
- **Brussels** - Bilingual French/Dutch format

---

## 🛠️ Development

### Make Commands

```bash
make dev      # Install dependencies and start dev server
make build    # Build Tailwind CSS
make run      # Build and start production server
```

### Project Structure

```
/data/                  # City styles and SVG template data (JSON)
/python/utils/          # Data loading utilities
/templates/             # Jinja2 HTML templates
/static/js/             # Client-side JavaScript for SVG generation
/static/css/            # Compiled Tailwind CSS
/openspec/              # OpenSpec specifications and changes
```

---

## 📋 Technical Details

- **Backend**: Python 3.11+ with Flask 3.0
- **Frontend**: Tailwind CSS + vanilla JavaScript
- **SVG Generation**: Client-side rendering with template-based approach
- **Data Storage**: JSON files for city definitions and SVG templates
- **Package Management**: uv (Python), npm (Node.js)
- **Build Tools**: Make commands, Tailwind CLI

---

## 🎨 Design Philosophy

All street sign styles are based on authentic city designs, focusing on:
- Visual accuracy to real-world signs
- Print-ready output quality
- Fast, client-side processing
- Clean, intuitive user interface

---

## 📚 Additional Documentation

- **`/CLAUDE.md`** - AI assistant context and project objectives
- **`/openspec/project.md`** - Project context and conventions
- **`/openspec/specs/`** - Architecture and styling specifications
- **`/openspec/changes/`** - OpenSpec change proposals and history

---

## 📄 License

MIT License - Feel free to use for personal or commercial projects.
