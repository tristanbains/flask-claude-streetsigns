# Flask Project Scaffold

This is a template repository for creating Flask web applications with pre-configured architecture and styling standards.

---

## 🎯 What's Included

This scaffold provides:
- **Pre-configured Flask architecture** - Structure, patterns, and conventions (see `/openspec/specs/architecture/`)
- **Standardized design system** - Complete Tailwind CSS + DaisyUI styling guide (see `/openspec/specs/styling/`)
- **OpenSpec workflow** - Structured development with AI assistance
- **Build pipeline** - Tailwind CSS compilation, uv package management, Make commands

---

## 🚀 Getting Started

### 1. Generate Your Project Brief

1. Open Claude Web (https://claude.ai)
2. Attach `/prompts/PROJECT_BRIEF_FORMAT.md`
3. Copy and paste `/prompts/SYSTEM_PROMPT.md`
4. Replace the last line with your project description
5. Claude will generate a structured PROJECT_BRIEF.md
6. Save it to `/project-brief/PROJECT_BRIEF.md`

**For detailed instructions, see `/prompts/README.md`**

### 2. Initialize Your Project

Follow the initialization steps in `/prompts/README.md` to:
- Create an initialization proposal using OpenSpec
- Update all documentation for your specific project
- Transform this scaffold into your project repository
- Create initial project structure

### 3. Continue Building

Use `/openspec:proposal` to add features and functionality following the pre-configured architecture and styling standards.

---

## 📋 Prerequisites

Before starting, ensure you have installed:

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

3. **OpenSpec CLI**
   ```bash
   openspec --version
   ```
   Install:
   ```bash
   npm install -g @fission-ai/openspec@latest
   ```

4. **Git**
   ```bash
   git --version
   ```

---

## 🛠️ Initial Setup

After cloning this repository:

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

## 📚 Additional Documentation

- **`/prompts/README.md`** - Complete guide for using prompts and initializing projects
- **`/prompts/SYSTEM_PROMPT.md`** - Short prompt to paste in Claude Web
- **`/prompts/PROJECT_BRIEF_FORMAT.md`** - Format specification to attach in Claude Web
- **`/project-brief/README.md`** - How to create and use project briefs
- **`/openspec/specs/README.md`** - Explanation of pre-populated architecture and styling specs
- **`SCAFFOLD_REFERENCE.md`** - Technical reference for template maintainers

---

## 🎯 Philosophy

This scaffold separates concerns:
- **WHAT to build** → Project brief (your unique idea)
- **HOW to structure** → Architecture spec (pre-configured)
- **HOW to design** → Styling spec (pre-configured)

Focus on describing your features and functionality. The scaffold handles the rest.

---

## 📄 License

[Your License Here]
