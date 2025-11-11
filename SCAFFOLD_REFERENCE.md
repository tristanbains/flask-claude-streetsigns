# Scaffold Reference

This document contains technical reference information for **template maintainers**. If you're using this scaffold to create a new project, see `README.md` instead.

These are one-time setup instructions that were used to create this scaffold repository.

---

## Prerequisites

Before starting, ensure you have installed:

1. **Node.js 20.19+**
   - Check: `node --version`
   - Download: https://nodejs.org/

2. **uv (Python package manager)**
   - Check: `uv --version`
   - Install: `curl -LsSf https://astral.sh/uv/install.sh | sh`

3. **OpenSpec CLI**
   - Check: `openspec --version`
   - Install: `npm install -g @fission-ai/openspec@latest`

4. **Git**
   - Check: `git --version`

---

## Setup Steps

### Step 1: Navigate to Repository

```bash
cd flask-claude
```

### Step 2: Initialize OpenSpec

```bash
openspec init
```

**When prompted:**
- Select **Claude Code** as your AI tool
- Confirm the initialization

**This creates:**
- `/openspec/` directory structure
- `/openspec/specs/` folder
- `/openspec/changes/` folder
- `/openspec/archive/` folder
- `AGENTS.md` file (OpenSpec instructions for AI tools)
- Claude Code slash command integration files

### Step 3: Create Specification Folders

```bash
mkdir -p openspec/specs/architecture
mkdir -p openspec/specs/styling
```

### Step 4: Add Specification Files

Copy the converted specification files into the correct locations:

```bash
# Copy architecture spec
cp /path/to/outputs/openspec/specs/architecture/spec.md openspec/specs/architecture/

# Copy styling spec
cp /path/to/outputs/openspec/specs/styling/spec.md openspec/specs/styling/

# Copy specs README
cp /path/to/outputs/openspec/specs/README.md openspec/specs/
```

**These files should contain:**
- `architecture/spec.md` - Flask blueprint in strict OpenSpec format (GIVEN/WHEN/THEN)
- `styling/spec.md` - Styling guide in strict OpenSpec format (GIVEN/WHEN/THEN)
- `README.md` - Explanation of pre-populated specs

### Step 5: Create Project Brief Folder

```bash
mkdir -p project-brief
```

### Step 6: Add Project Brief README

```bash
cp /path/to/outputs/project-brief/README.md project-brief/
```

### Step 7: Create Prompts Folder

```bash
mkdir -p prompts
```

### Step 8: Add Prompt Files

```bash
# Copy prompt template
cp /path/to/outputs/prompts/PROMPT_PROJECT_BRIEF.md prompts/

# Copy prompts README
cp /path/to/outputs/prompts/README.md prompts/
```

### Step 9: Update Root README

```bash
cp /path/to/outputs/README.md ./
```

This replaces the existing README with the OpenSpec-enhanced version.

### Step 10: Remove Old Documentation

```bash
# Remove the /docs/ folder (no longer needed with OpenSpec)
rm -rf docs/
```

**Note:** If you have any custom documentation you want to keep, move it to an appropriate location before deleting.

### Step 11: Verify Structure

Check that your repository now has this structure:

```
flask-claude/
├── README.md (updated)
├── AGENTS.md (created by openspec init)
├── app.py
├── config.yaml
├── Makefile
├── package.json
├── tailwind.config.js
├── .env.example
├── .gitignore
├── CLAUDE.md
├── /python/
│   └── /utils/
├── /templates/
├── /static/
├── /data/
├── /openspec/
│   ├── /specs/
│   │   ├── README.md
│   │   ├── /architecture/
│   │   │   └── spec.md
│   │   └── /styling/
│   │       └── spec.md
│   ├── /changes/ (empty)
│   └── /archive/ (empty)
├── /project-brief/
│   └── README.md
└── /prompts/
    ├── README.md
    └── PROMPT_PROJECT_BRIEF.md
```

### Step 12: Test the Template

Verify everything works:

```bash
# Install Node dependencies
npm install

# Install Python dependencies
uv sync

# Build CSS
npm run build

# Start dev server
make dev
```

Visit `http://localhost:5000` and verify the template homepage loads.

### Step 13: Test OpenSpec Integration

```bash
# List specs (should show architecture and styling)
openspec list

# Verify no active changes
openspec list
# Should show: "No active changes"
```

### Step 14: Commit Changes

```bash
git add .
git commit -m "Initialize OpenSpec workflow with architecture and styling specs"
```

### Step 15: Create Test Project

Test the template workflow:

1. Create a simple PROJECT_BRIEF.md using the prompt
2. Place in `/project-brief/`
3. Open Claude Code
4. Run: `/openspec:proposal Create initial project from /project-brief/PROJECT_BRIEF.md`
5. Verify Claude reads all specs correctly
6. Verify proposal looks good

**If test successful, revert:**
```bash
git reset --hard HEAD
```

### Step 16: Mark as GitHub Template

1. Push to GitHub:
   ```bash
   git push origin main
   ```

2. Go to GitHub repository settings

3. Under "General" section, check **"Template repository"**

4. Save changes

---

## Verification Checklist

Before marking as template, verify:

- [ ] OpenSpec initialized (`openspec list` works)
- [ ] Architecture spec exists and formatted correctly
- [ ] Styling spec exists and formatted correctly
- [ ] Specs README explains pre-populated specs
- [ ] Project-brief folder created with README
- [ ] Prompts folder created with files
- [ ] Root README updated with OpenSpec workflow
- [ ] Old /docs/ folder removed
- [ ] Template runs successfully (`make dev`)
- [ ] Test project creation works
- [ ] All changes committed and pushed
- [ ] GitHub template checkbox enabled

---

## Maintenance

### Updating Specs

If you need to update the architecture or styling specs:

1. Edit the spec files directly:
   - `openspec/specs/architecture/spec.md`
   - `openspec/specs/styling/spec.md`

2. Test with a sample project

3. Commit and push changes

4. All new projects from template will get updated specs

### Updating Prompts

If you improve the prompt templates:

1. Edit `prompts/PROMPT_PROJECT_BRIEF.md`

2. Test with Claude Web

3. Commit and push

4. All team members will get updated prompts

### Updating OpenSpec

To update OpenSpec CLI:

```bash
npm install -g @fission-ai/openspec@latest
```

Then in each project using the template:

```bash
cd project
openspec update
```

This regenerates AGENTS.md and command files with latest OpenSpec features.

---

## Troubleshooting

### OpenSpec init fails

**Error:** Command not found
**Solution:** Install OpenSpec CLI: `npm install -g @fission-ai/openspec@latest`

### Specs not being read by Claude Code

**Solution:** 
- Check files are in correct locations
- Verify OpenSpec initialized (AGENTS.md exists)
- Run `openspec update` in project
- Restart Claude Code

### Make commands fail

**Solution:**
- Verify uv is installed: `uv --version`
- Check you're in project root
- Ensure pyproject.toml is present

### CSS not building

**Solution:**
- Verify npm dependencies installed: `npm install`
- Check tailwind.config.js is present
- Ensure input.css exists in static/css/

---

## Template Ready

Once all steps are complete and verified:

✅ Your flask-claude template is ready for use!

Team members can now:
1. Click "Use this template" on GitHub
2. Clone their new repository
3. Use prompts to create PROJECT_BRIEF.md
4. Build projects with OpenSpec workflow

All projects will inherit the pre-populated specs and consistent workflow.
