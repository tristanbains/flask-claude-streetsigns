<!-- OPENSPEC:START -->
# OpenSpec Instructions

These instructions are for AI assistants working in this project.

Always open `@/openspec/AGENTS.md` when the request:
- Mentions planning or proposals (words like proposal, spec, change, plan)
- Introduces new capabilities, breaking changes, architecture shifts, or big performance/security work
- Sounds ambiguous and you need the authoritative spec before coding

Use `@/openspec/AGENTS.md` to learn:
- How to create and apply change proposals
- Spec format and conventions
- Project structure and guidelines

Keep this managed block so 'openspec update' can refresh the instructions.

<!-- OPENSPEC:END -->

# Project Context for Claude

## ⚠️ Scaffold State - Project Not Yet Initialized

This repository is a **Flask project scaffold** in its initial state. It has not yet been initialized with a specific project.

### What This Means

This scaffold provides:
- Pre-configured Flask architecture patterns (see `/openspec/specs/architecture/spec.md`)
- Standardized design system with Tailwind CSS (see `/openspec/specs/styling/spec.md`)
- OpenSpec workflow for structured development
- Ready-to-use build pipeline and tooling

### Initialization Required

To transform this scaffold into a project:

1. **User must generate PROJECT_BRIEF.md**
   - Files: `/prompts/SYSTEM_PROMPT.md` and `/prompts/PROJECT_BRIEF_FORMAT.md`
   - Process: Attach format file to Claude Web, paste system prompt, describe project, save output to `/project-brief/PROJECT_BRIEF.md`
   - See `/prompts/README.md` for detailed instructions

2. **Create initialization proposal** using `/openspec:proposal`
   - Task: "Initialize project from PROJECT_BRIEF"
   - Must include requirements to:
     - **Update `/README.md`** - Replace scaffold instructions with project-specific overview (name, description, features, setup instructions)
     - **Update this `/CLAUDE.md`** - Replace this scaffold state section with actual project context (current objective, next steps, key decisions)
     - **Update `/openspec/project.md`** - Fill in project name, description, and context
     - **Implement initial structure** - Create foundational files, routes, and templates based on the brief

3. **Apply the initialization proposal**
   - Review generated proposal
   - Run `/openspec:apply` to implement
   - Verify all scaffold references are replaced with project-specific content

4. **Continue development**
   - Use `/openspec:proposal` for feature additions
   - All architecture and styling specs remain enforced

### After Initialization

This section will be completely replaced with:

```markdown
## Current Objective
[Specific project goal from PROJECT_BRIEF]

## Next Steps
- [ ] [Feature/task from project plan]
- [ ] [Feature/task from project plan]

## Key Decisions
[Project-specific architectural choices and rationale]
```

### Important Notes

- **Do not create feature proposals until initialization is complete**
- The initialization proposal is the FIRST proposal for any new project
- Architecture and styling specs are preserved and enforced across all changes
- All scaffold documentation must be transformed during initialization
