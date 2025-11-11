# Specifications

This folder contains the source of truth for all project requirements.

---

## Pre-Populated Specifications (DO NOT MODIFY)

The following specifications are pre-populated in the template and enforced automatically on every change proposal:

### `architecture/spec.md`
**Purpose:** Defines Flask application architecture, conventions, and best practices

**Key Areas:**
- Python version and package management (uv)
- Application structure and file organization
- Configuration management (YAML)
- Template inheritance and component reusability
- Unique ID naming conventions
- Asset pipeline (Tailwind CSS build process)
- Development workflow (Make commands)
- Data storage patterns
- Environment variables and secrets
- Documentation requirements

**Usage:** Claude Code automatically reads and enforces these rules during implementation. You do NOT need to specify architecture details in your project briefs or proposals.

---

### `styling/spec.md`
**Purpose:** Defines the complete design system using Tailwind CSS utility classes

**Key Areas:**
- Color palette (primary, accent, backgrounds, text, status badges)
- Typography hierarchy (H1-H4, body text, metadata)
- Spacing system (containers, sections, components, grids)
- Component styles (buttons, cards, badges)
- Roundedness requirements (rounded-full for buttons, rounded-2xl/3xl for blocks)
- Transitions and shadows
- Overall aesthetic philosophy

**Usage:** Claude Code automatically applies these styling rules to all components. You do NOT need to specify Tailwind classes or design system details in your project briefs.

---

## How These Specs Work

When you create an OpenSpec proposal (e.g., `/openspec:proposal Create initial project`), Claude Code:

1. **Reads your project brief** from `/project-brief/PROJECT_BRIEF.md`
2. **Automatically includes** `architecture/spec.md` requirements
3. **Automatically includes** `styling/spec.md` requirements
4. **Generates a proposal** that combines all three sources

This means:
- ✅ You describe **WHAT** to build (features, user flows, data)
- ✅ Architecture spec defines **HOW** to structure it
- ✅ Styling spec defines **HOW** to design it

---

## Project-Specific Specifications

As your project develops, additional specs will be created:

### `project/spec.md`
Created from your initial project brief. Contains:
- Project-specific features and requirements
- User flows and interactions
- Data schemas and validation rules
- Route definitions
- Success criteria

This spec grows and evolves through the OpenSpec workflow as you add features.

---

### Additional Specs (as needed)
For complex projects, you may develop additional specification files:
- `api/spec.md` - API endpoints and contracts
- `auth/spec.md` - Authentication and authorization
- `data-processing/spec.md` - Data transformation logic
- etc.

These are created through OpenSpec proposals as your project requires them.

---

## Working with Specs

### Creating Proposals
When you run `/openspec:proposal [description]`, Claude Code will:
- Read relevant specs (architecture, styling, project)
- Create a change proposal with tasks
- Generate spec deltas (additions/modifications)

### Reviewing Specs
To view all current specs:
```bash
openspec list
```

To view a specific change:
```bash
openspec show [change-name]
```

### Validating Specs
To check spec formatting:
```bash
openspec validate [change-name]
```

### Archiving Changes
When a feature is complete:
```bash
/openspec:archive [change-name]
```

This merges the spec deltas back into the source-of-truth specs.

---

## Important Notes

1. **DO NOT modify** `architecture/spec.md` or `styling/spec.md` unless you have a specific reason to deviate from the standard Flask template patterns.

2. **All projects** built from this template automatically inherit these standards, ensuring consistency across your work.

3. **Claude Code enforces** these specifications automatically during implementation. You don't need to remind it about Flask conventions or Tailwind classes.

4. **Project-specific requirements** go in project briefs and proposals, not in the pre-populated specs.

---

## Spec Format

All specs follow OpenSpec format:
- `### Requirement: [Name]` - Each requirement has a clear name
- `#### Scenario: [Description]` - Scenarios define testable conditions
- SHALL/MUST keywords - Indicate mandatory requirements

This format enables:
- Clear requirement tracking
- Automated validation
- Change impact analysis
- Historical audit trail
