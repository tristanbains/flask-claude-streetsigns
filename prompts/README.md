# Prompts for Claude Web

This folder contains prompts for generating structured project documentation using Claude Web.

---

## Available Files

### `SYSTEM_PROMPT.md`

**Purpose:** Short prompt text to paste into Claude Web

**Length:** ~800 characters (stays as text when pasted, not converted to file)

### `PROJECT_BRIEF_FORMAT.md`

**Purpose:** Detailed format specification to attach to Claude Web

**Contains:**
- Complete output format with 7 required sections
- Context about pre-configured architecture and styling
- Instructions for asking follow-up questions
- Validation checklist

---

## How to Use These Prompts

### Step-by-Step Process

#### 1. Open Claude Web
Go to https://claude.ai and start a new conversation

#### 2. Attach the Format File
- Click the attachment button (paperclip icon) in Claude Web
- Navigate to `/prompts/PROJECT_BRIEF_FORMAT.md`
- Attach the file to your conversation

#### 3. Copy and Paste System Prompt
- Open `/prompts/SYSTEM_PROMPT.md` in your editor
- Select all text (Cmd+A / Ctrl+A)
- Copy to clipboard (Cmd+C / Ctrl+C)
- Paste into Claude Web chat (Cmd+V / Ctrl+V)

#### 4. Replace Last Line with Your Project Description
- Delete the line: `[REMOVE THIS LINE AND DESCRIBE YOUR PROJECT IDEA]`
- Type or dictate your project description in its place

#### 5. Submit and Interact
- Send the message to Claude
- **Claude may ask follow-up questions** - answer them to clarify your requirements
- Continue the conversation until the brief is complete

#### 6. Review the Output
Claude will generate structured markdown following the PROJECT_BRIEF format

#### 7. Save the Output
- Copy the generated markdown (the complete PROJECT_BRIEF.md document)
- Save as `/project-brief/PROJECT_BRIEF.md` in your cloned project repository

---

## What These Files Do

### `SYSTEM_PROMPT.md` (The Short Prompt)
- References the attached format file
- Instructs Claude to read the format specification
- Requires follow-up questions if project description is unclear
- Enforces the 7-section output structure
- Validates completeness before providing output

### `PROJECT_BRIEF_FORMAT.md` (The Format Specification)
Provides complete context:
- **Pre-configured elements:** Flask architecture, design system, tech stack
- **Required output format:** 7 sections with specific structure
- **Quality requirements:** Concrete examples, specific data structures, detailed user flows
- **Validation checklist:** Ensures all requirements are met

### Result
Claude Web will generate a PROJECT_BRIEF.md with:
- Project overview (purpose, users, value)
- Core features (3-7 specific features)
- User flows (step-by-step narratives)
- Data requirements (specific formats and structures)
- Routes and pages (all URLs with purposes)
- Success criteria (testable outcomes)
- Out of scope items (V1 exclusions)

All focused on WHAT to build, not HOW (architecture/styling already configured).

---

## Tips for Better Results

### Be Specific About Features
❌ "User management"
✅ "Users can create accounts with email/password, update profile info, and reset forgotten passwords"

### Detail User Flows
❌ "Users can upload files"
✅ "User clicks upload button, selects CSV file from computer, sees file preview with row count, clicks process button, sees results displayed in table format"

### Define Clear Data Structures
❌ "Store user data"
✅ "CSV file with columns: user_id, email, name, created_at, last_login"

### Make Success Criteria Testable
❌ "App works well"
✅ "User can complete signup flow in under 2 minutes, validation errors appear within 1 second, all pages load without console errors"

---

## Using Voice Dictation

### In Claude Web:
1. Look for the microphone icon in the input box
2. Click to start voice dictation
3. Speak naturally about your project idea
4. Claude transcribes and processes your speech

### Tips for Voice Dictation:
- Speak clearly and at a normal pace
- Pause between major sections
- Say "comma" or "period" for punctuation if needed
- Review transcription before submitting

---

## After Generating Your Brief

Once you've created your PROJECT_BRIEF.md and saved it to `/project-brief/PROJECT_BRIEF.md` in your repository, follow these steps to initialize your project:

### Step 1: Create Initialization Proposal

Open Claude Code in your project directory and run:

```
/openspec:proposal Initialize project from PROJECT_BRIEF
```

### Step 2: Ensure Proper Initialization Requirements

The initialization proposal **must include** these requirements to properly transform the scaffold into your project:

**Required Documentation Updates:**

1. **Update `/README.md`**
   - Replace scaffold instructions with project-specific overview
   - Include: project name, description, key features
   - Include: project-specific setup instructions
   - Include: how to run and test THIS project
   - Remove all scaffold references

2. **Update `/CLAUDE.md`**
   - Replace the "⚠️ Scaffold State" section entirely
   - Add "Current Objective" with your project goal from the brief
   - Add "Next Steps" with prioritized features/tasks from the brief
   - Add "Key Decisions" with project-specific architectural choices (if any beyond the specs)

3. **Update `/openspec/project.md`**
   - Fill in project name and description
   - Add relevant project context
   - Document project-specific conventions (if any)

**Required Implementation:**

4. **Implement Initial Project Structure**
   - Create routes from "Routes & Pages" section of the brief
   - Create templates for each page
   - Set up data files/structures from "Data Requirements" section
   - Implement foundational features needed for basic functionality
   - Ensure all code follows the architecture and styling specs

### Step 3: Review the Proposal

Before applying, verify the proposal includes:
- ✅ All four documentation updates above
- ✅ Initial routes and templates
- ✅ Data structure setup
- ✅ Core functionality from the brief
- ✅ Follows architecture spec (`/openspec/specs/architecture/spec.md`)
- ✅ Follows styling spec (`/openspec/specs/styling/spec.md`)

### Step 4: Apply the Initialization

Once the proposal looks complete:

```
/openspec:apply [change-name]
```

### Step 5: Test Your Initialized Project

```bash
make dev
```

Visit `http://localhost:5000` and verify:
- Routes work as expected
- Initial functionality is present
- Design follows the styling spec
- No scaffold references remain in documentation

### Step 6: Archive the Initialization

Once everything works:

```
/openspec:archive [change-name]
```

### Step 7: Continue Development

Your project is now initialized! Continue building features with:

```
/openspec:proposal [feature description]
```

Each proposal will automatically reference the architecture and styling specs, ensuring consistency across all changes.

---

## Important Notes About Initialization

- **The initialization proposal is always the FIRST proposal** for a new project
- **Do not create feature proposals before initialization** - the scaffold must be transformed first
- **All documentation must be updated** - no scaffold references should remain after initialization
- **Architecture and styling specs are preserved** - they continue to enforce standards across all future changes
- **Data files should be created during initialization** - even if they start empty, the structure should exist

---

## Troubleshooting

### "Output is too vague"
- Provide more specific details in your description
- Describe concrete features, not abstract concepts
- Include example user scenarios

### "Output includes architecture details"
- The prompt should prevent this
- If it happens, manually remove architecture sections
- Focus output on features, flows, and data only

### "Missing required sections"
- Check that entire prompt was copied
- Ensure Claude Web received the full prompt
- Try regenerating with more detail

### "Want to modify the brief"
- You can edit the generated markdown directly
- Or start a new conversation with revised input
- Or ask Claude Web to modify specific sections

---

## Multiple Projects

You can use the same prompt for multiple projects:
1. Each project gets its own PROJECT_BRIEF.md
2. Copy prompt fresh for each project
3. Prompts are version-controlled with template
4. All team members use identical prompts

This ensures consistency across all projects built from this template.

---

## Customizing Prompts

If you want to customize prompts for your workflow:
1. Edit the prompt file directly
2. Keep the core structure (context, format, instructions)
3. Commit changes so team uses updated version
4. Test with a sample project first

**Note:** The current prompts are optimized for the Flask template with OpenSpec workflow. Significant changes may affect Claude Code's ability to process the output correctly.
