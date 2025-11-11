# Flask Application Architecture Specification

## Purpose

This specification defines the mandatory architecture, conventions, and operational procedures for all Flask projects built from this template, ensuring maintainability, consistency, and optimal performance with AI coding assistants.

---

## Requirements

### Requirement: Python Version
The application SHALL use the latest stable Python 3.11 or higher.

#### Scenario: Python version check
- GIVEN a new project is initialized
- WHEN the Python version is checked
- THEN it MUST be Python 3.11 or higher

---

### Requirement: Package Manager
The application SHALL use uv as the exclusive package manager for Python dependencies.

#### Scenario: Installing dependencies
- GIVEN a project needs Python packages installed
- WHEN dependencies are installed
- THEN the command `uv sync` MUST be used

#### Scenario: Running Python application
- GIVEN the application needs to be executed
- WHEN the application is started
- THEN the command `uv run python app.py` MUST be used

---

### Requirement: Application Entry Point
The application SHALL have a single entry point at `app.py` in the project root that contains only imports and top-level route definitions.

#### Scenario: Entry point file structure
- GIVEN the Flask application exists
- WHEN examining the `app.py` file
- THEN it MUST contain only:
  - Import statements
  - Flask app instance creation
  - Configuration loading
  - Route definitions
  - Main execution block

#### Scenario: Substantive logic placement
- GIVEN a route handler needs business logic
- WHEN the logic exceeds simple routing
- THEN the logic MUST be extracted to `/python/` directory

---

### Requirement: Application Factory Pattern Prohibition
The application SHALL NOT use an application factory pattern. The Flask instance MUST be created directly in `app.py`.

#### Scenario: Flask instance creation
- GIVEN a Flask application is initialized
- WHEN the Flask instance is created
- THEN it MUST be created directly as `app = Flask(__name__)` in `app.py`
- AND it MUST NOT be wrapped in a `create_app()` or `make_app()` function

---

### Requirement: Code Separation
All substantive Python logic SHALL reside in dedicated files within the `/python/` subdirectory.

#### Scenario: Business logic organization
- GIVEN a developer creates utility functions or classes
- WHEN the code contains business logic, data processing, or service functions
- THEN it MUST be placed in `/python/` directory with appropriate module structure

#### Scenario: Route handler simplicity
- GIVEN a route handler in `app.py`
- WHEN the handler contains more than basic request/response handling
- THEN complex logic MUST be extracted to `/python/` modules

---

### Requirement: Configuration Management
The application SHALL load all configuration from a `config.yaml` file using a dedicated utility function.

#### Scenario: Configuration file existence
- GIVEN a Flask application is initialized
- WHEN the application starts
- THEN a `config.yaml` file MUST exist in the project root

#### Scenario: Configuration loading
- GIVEN the application needs configuration
- WHEN the application starts
- THEN configuration MUST be loaded using `load_config_from_yaml('config.yaml')`
- AND the function MUST be defined in `/python/utils/config.py`

#### Scenario: PyYAML dependency
- GIVEN a project uses YAML configuration
- WHEN dependencies are defined
- THEN `pyyaml` MUST be included in `requirements.txt`

---

### Requirement: Project Structure
The application SHALL adhere to the standard folder structure.

#### Scenario: Required directories
- GIVEN a new Flask project is created
- WHEN the folder structure is examined
- THEN the following directories MUST exist:
  - `/python/utils/` for utility functions
  - `/templates/` for Jinja2 HTML templates
  - `/templates/macros/` for reusable components
  - `/static/css/` for stylesheets
  - `/static/js/` for JavaScript files
  - `/data/` for data files
  - `/openspec/specs/` for specifications

---

### Requirement: Template Extension
All major templates SHALL extend the base template located at `/templates/base.html`.

#### Scenario: Template inheritance
- GIVEN a new HTML template is created
- WHEN the template renders a full page
- THEN it MUST include `{% extends "base.html" %}` at the top
- AND it MUST override appropriate blocks defined in `base.html`

---

### Requirement: Component Reusability
Any HTML element or style repeated across multiple pages SHALL be defined as a Jinja2 macro in `/templates/macros/`.

#### Scenario: Repeated component identification
- GIVEN an HTML component appears on multiple pages
- WHEN implementing the component
- THEN it MUST be extracted as a Jinja2 macro
- AND the macro MUST be placed in `/templates/macros/[component-name].html`

#### Scenario: Macro usage
- GIVEN a Jinja2 macro exists
- WHEN using the macro in a template
- THEN it MUST be imported using `{% from 'macros/[file].html' import [macro-name] %}`

---

### Requirement: Styling Source
Tailwind CSS utility classes SHALL be the exclusive source of styling, applied within Jinja2 templates or macros.

#### Scenario: Style application
- GIVEN an HTML element needs styling
- WHEN applying styles
- THEN Tailwind utility classes MUST be used in the template
- AND custom CSS files MUST NOT be created

#### Scenario: JavaScript styling limitation
- GIVEN JavaScript is used in the application
- WHEN JavaScript manipulates the DOM
- THEN it MUST NOT be the primary source for changing CSS classes
- AND JavaScript MAY only toggle classes for interactive states (dark mode, mobile menu)

---

### Requirement: Unique ID Naming Convention
Every primary HTML element SHALL have a unique ID following the hierarchical naming convention.

#### Scenario: ID format
- GIVEN an HTML element requires an ID
- WHEN assigning the ID
- THEN it MUST follow the format: `[template-name]--[block-name]--[context]`
- AND it MUST use the `get_id()` helper function where possible

#### Scenario: ID in loops
- GIVEN an element is rendered in a loop
- WHEN assigning the ID
- THEN it MUST include the loop index: `[template-name]--[block-name]--{{ loop.index }}`

---

### Requirement: Jinja2 ID Helper
The application SHALL provide a global `get_id()` helper function for generating unique element IDs.

#### Scenario: Helper function existence
- GIVEN the Flask application is initialized
- WHEN Jinja2 environment is configured
- THEN a global function `get_id()` MUST be registered
- AND it MUST be defined in `/python/utils/jinja_helpers.py`

#### Scenario: Helper function usage
- GIVEN a template needs to generate an element ID
- WHEN using the helper
- THEN it SHALL be called as `{{ get_id('block-name', context='optional') }}`

---

### Requirement: Asset Pipeline
CSS SHALL be built via npm/Node.js pipeline, never loaded from CDNs.

#### Scenario: Tailwind CSS build
- GIVEN the application uses Tailwind CSS
- WHEN CSS needs to be generated
- THEN it MUST be built using `npm run build`
- AND the output MUST be located at `/static/css/main.css`

#### Scenario: Tailwind input file
- GIVEN Tailwind CSS is configured
- WHEN the input file is examined
- THEN `/static/css/input.css` MUST exist
- AND it MUST contain `@tailwind` directives

---

### Requirement: Development Workflow
The application SHALL provide Make commands for common development tasks.

#### Scenario: Development server
- GIVEN a developer wants to start the application
- WHEN running `make dev`
- THEN it MUST execute `uv sync` followed by `uv run python app.py`

#### Scenario: CSS build
- GIVEN styles need to be compiled
- WHEN running `make build`
- THEN it MUST execute `npm run build`

#### Scenario: Production run
- GIVEN the application runs in production mode
- WHEN running `make run`
- THEN it MUST build CSS and start the application

#### Scenario: Quick git operations
- GIVEN changes need to be committed quickly
- WHEN running `make git-quick m="message"`
- THEN it MUST execute `git add .`, `git commit -m "message"`, and `git push`

---

### Requirement: Data Storage
The application SHALL use CSV, JSON, or JSONL files in the `/data/` folder as the default data storage mechanism.

#### Scenario: Data file location
- GIVEN the application needs to store or read data
- WHEN data files are created
- THEN they MUST be placed in the `/data/` directory

#### Scenario: No hardcoded data
- GIVEN data is needed for the application
- WHEN implementing data access
- THEN data MUST NOT be hardcoded in Python files
- AND data MUST be loaded from files in `/data/`

---

### Requirement: Environment Variables
All secrets and environment-specific configuration SHALL be stored in a `.env` file.

#### Scenario: Secret storage
- GIVEN the application uses API keys or secrets
- WHEN secrets are configured
- THEN they MUST be placed in a `.env` file in the project root
- AND the `.env` file MUST be listed in `.gitignore`

#### Scenario: Environment example file
- GIVEN a project uses environment variables
- WHEN the repository is shared
- THEN a `.env.example` file MUST exist with placeholder values

#### Scenario: Loading environment variables
- GIVEN environment variables are defined
- WHEN the application starts
- THEN `python-dotenv` MUST be used to load variables from `.env`

---

### Requirement: Documentation Structure
The application SHALL maintain documentation in specific locations with defined purposes.

#### Scenario: README structure
- GIVEN the project has a README.md
- WHEN the README is examined
- THEN it MUST contain three sections:
  1. Project Description (high-level overview)
  2. User Instructions (installation and running)
  3. Developer Details (architecture and documentation references)

#### Scenario: CLAUDE.md structure
- GIVEN the project includes CLAUDE.md
- WHEN the file is examined
- THEN it MUST contain:
  - Current Objective
  - Next Steps (checklist format)
  - Key Decisions
  - See Also (links to detailed docs)

#### Scenario: Detailed documentation location
- GIVEN the project needs detailed technical documentation
- WHEN documentation is created
- THEN it MUST be placed in `/openspec/specs/` directory

---

### Requirement: PDF/Document Output
The application SHALL use browser-native "Print to PDF" functionality for document generation, not Python PDF libraries.

#### Scenario: PDF generation approach
- GIVEN the application needs to generate PDF output
- WHEN implementing PDF functionality
- THEN Python PDF generation libraries MUST NOT be used
- AND the application MUST use HTML/CSS with print optimization
- AND users MUST be instructed to use browser "Print to PDF"

#### Scenario: Print optimization
- GIVEN HTML is designed for PDF output
- WHEN styling for print
- THEN Tailwind print utility classes MUST be used (e.g., `print:hidden`, `print:p-8`)

---

### Requirement: Testing Approach
The application SHALL include basic tests focused on rapid MVP development, not comprehensive test coverage.

#### Scenario: Test scope
- GIVEN tests are implemented
- WHEN determining test coverage
- THEN tests MUST verify:
  - Homepage loads without errors
  - Core routes respond correctly
  - Basic functionality works as expected

#### Scenario: Testing framework
- GIVEN tests are needed
- WHEN choosing a testing framework
- THEN `pytest` MAY be used if tests are included

---

### Requirement: Documentation Maintenance
The application SHALL update documentation after each major feature or architectural change.

#### Scenario: Post-feature documentation
- GIVEN a feature is completed
- WHEN the feature is ready to commit
- THEN the following MUST be updated:
  1. CLAUDE.md (update objectives and next steps)
  2. README.md (if user-facing changes occurred)
  3. Relevant specs in `/openspec/specs/` (if requirements changed)

---

## Architecture Enforcement

This specification is enforced through:
1. OpenSpec workflow integration
2. Template repository structure
3. Code review against this specification
4. Automated validation where applicable

Deviations from this specification require explicit documentation and justification in the project's CLAUDE.md file.
