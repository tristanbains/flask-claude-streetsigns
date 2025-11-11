# Project Brief

This folder is where you place your `PROJECT_BRIEF.md` file after generating it from Claude Web.

---

## Purpose

The project brief serves as the **initial requirements document** for your Flask application. It captures:
- What the application does
- Who will use it
- Key features and functionality
- User flows and interactions
- Data requirements
- Success criteria

---

## Workflow

### 1. Generate Your Brief

Use the prompt template located at `/prompts/PROMPT_PROJECT_BRIEF.md`:

1. Open `/prompts/PROMPT_PROJECT_BRIEF.md`
2. Copy the entire prompt
3. Paste into Claude Web interface
4. Remove the last line as instructed
5. Dictate or type your project idea
6. Claude generates structured `PROJECT_BRIEF.md` output

### 2. Save Your Brief

Save the generated markdown as:
```
/project-brief/PROJECT_BRIEF.md
```

**Important:** The filename MUST be exactly `PROJECT_BRIEF.md` for OpenSpec to find it.

### 3. Build Your Project

Open Claude Code in your project directory and run:
```
/openspec:proposal Create initial project from /project-brief/PROJECT_BRIEF.md
```

Claude Code will:
- Read your `PROJECT_BRIEF.md`
- Read `/openspec/specs/architecture/spec.md` (Flask blueprint)
- Read `/openspec/specs/styling/spec.md` (design system)
- Create a comprehensive proposal combining all requirements

---

## What to Include in Your Brief

Your brief should focus on **WHAT** the application does, not **HOW** it's built:

### ✅ DO Include:
- Project purpose and target users
- Core features and functionality
- User flows (step-by-step interactions)
- Data requirements (formats, structures)
- Routes and pages needed
- Success criteria (testable outcomes)

### ❌ DO NOT Include:
- Flask architecture details (handled by `/openspec/specs/architecture/spec.md`)
- Tailwind classes or styling rules (handled by `/openspec/specs/styling/spec.md`)
- File organization patterns (handled by architecture spec)
- Component design decisions (handled by styling spec)

---

## After Initial Setup

Once your project is built from the initial brief:

1. The brief **remains in this folder** as documentation of original intent
2. Living requirements move to `/openspec/specs/project/spec.md`
3. Future features use OpenSpec proposals, not additional briefs

**You only create PROJECT_BRIEF.md once per project.**

---

## Example Brief Structure

Your generated brief will look like:

```markdown
# Project Brief: [Your Project Name]

## 1. Project Overview
- Purpose: ...
- Target User: ...
- Core Value: ...

## 2. Core Features
- Feature 1: ...
- Feature 2: ...

## 3. User Flows
1. User lands on...
2. User clicks...
3. System responds...

## 4. Data Requirements
[File formats and structures]

## 5. Routes & Pages
- `/` - Homepage
- `/other` - Other page

## 6. Success Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## 7. Out of Scope (V1)
- Future enhancement 1
- Future enhancement 2
```

---

## Tips

1. **Be specific about features** - Clear feature descriptions lead to better implementations
2. **Detail user flows** - Step-by-step flows help Claude understand interactions
3. **Define success criteria** - Testable outcomes ensure completeness
4. **Keep it focused** - Start with MVP features, add complexity later
5. **Trust the specs** - Don't worry about architecture or styling details

---

## Troubleshooting

### "Claude Code can't find my brief"
- Check filename is exactly `PROJECT_BRIEF.md` (case-sensitive)
- Check file is in `/project-brief/` folder
- Try absolute path in command: `/openspec:proposal Create initial project from /project-brief/PROJECT_BRIEF.md`

### "Generated proposal is missing requirements"
- Check your brief includes all required sections
- Verify brief is properly formatted markdown
- Review brief for clarity and completeness

### "Want to modify the brief after starting"
- Edit `PROJECT_BRIEF.md` directly
- Re-run the proposal command
- Or create a new OpenSpec proposal for the changes
