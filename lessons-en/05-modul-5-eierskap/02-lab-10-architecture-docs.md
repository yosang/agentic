---
title: "Lab 10. ARCHITECTURE.md, ADR, and handover"
description: "Add a tripwire in AGENTS.md, build the architecture-docs skill, and verify that it stays silent on routine edits while updating ARCHITECTURE.md and docs/adr.md on architectural changes."
order: 2
duration: "25 min"
kind: "lab"
---

## Keep your overview alive without extra paperwork

In this lab, you will build the loop from the previous lesson inside `demo-app/` and verify that it only triggers when the architecture itself changes.

1. The skill `.agents/skills/architecture-docs/SKILL.md` that maintains `ARCHITECTURE.md` and `docs/adr.md`.
2. A short three line tripwire in `demo-app/AGENTS.md` (from Lab 7).
3. Two tests back to back: first a routine text edit that should leave documentation untouched, then a real storage change that should update both `ARCHITECTURE.md` and `docs/adr.md`.

> **Switch workspace before starting.** Open **`demo-app/` as its own workspace** in your editor (switching back from `agentic` after GitHub Actions in Lab 9) so `AGENTS.md`, `.agents/`, and hooks load automatically.

## Step 1. Create the skill folder

Run the command for your operating system in a terminal inside `demo-app/`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force .agents/skills/architecture-docs
```

```bash
# Mac and Linux
mkdir -p .agents/skills/architecture-docs
```

## Step 2. Write the architecture-docs skill

Create `.agents/skills/architecture-docs/SKILL.md` inside `demo-app/` and paste the content below.

```markdown
---
name: architecture-docs
description: >-
    Updates passive project overview in ARCHITECTURE.md (module structure and
    architectural boundaries) and docs/adr.md (Architecture Decision Records).
    Activate ONLY when a change touches security, authentication, data model,
    storage, or new module structure. Never run for routine UI changes, copy
    edits, or minor bug fixes.
---

# architecture-docs

Keeps passive architecture documentation short and current on disk so
developers and fresh agent sessions get an instant overview without bloating
AGENTS.md.

## 1. Update ARCHITECTURE.md at the module level

Create or update `ARCHITECTURE.md` in the project root (max 45 lines).
Describe only coarse grained modules, data flow, and fixed architectural
boundaries that rarely change. Avoid line numbers and small helper functions
that quickly go stale.

## 2. Add a new ADR in docs/adr.md

Create or update `docs/adr.md` with a short new section numbered sequentially
(`## ADR 001 ...`, `## ADR 002 ...`). Each decision should have four short
bullets totaling at most ten lines.

- **Status** (`Accepted` or `Superseded by ADR ...`)
- **Context** (what problem or constraint triggered the choice)
- **Decision** (what we chose and which modules own the logic)
- **Consequences** (the benefit gained and what pitfall to watch out for later)
```

> **Tip.** Because `SKILL.md` contains no project names or hardcoded paths, you can copy `architecture-docs` straight into `../lab/skills/` or your own global skills library without changing a single line.

## Step 3. Add the tripwire to AGENTS.md

Open `AGENTS.md` inside `demo-app/` (created in Lab 7) and append this short block at the bottom.

```markdown
## Architecture and decision log

- Module overview and architectural boundaries live in `ARCHITECTURE.md`, and architecture decisions live in `docs/adr.md` (read only when needed).
- Routine UI edits, copy fixes, and small bug fixes must NOT be documented there.
- When a change touches security, authentication, data model, storage, or module structure, update the documentation following `.agents/skills/architecture-docs/SKILL.md`.
```

## Step 4. Verify the tripwire stays silent on everyday edits

Start a new chat with **`demo-app/` as the active workspace** and request a routine text change.

> Change the `<h1>` heading in `public/index.html` to `Today's tasks`.

Check your file explorer afterwards. The agent should only have edited `public/index.html`, without creating either `ARCHITECTURE.md` or `docs/adr.md`. The tripwire added zero noise to a small everyday task.

## Step 5. Verify the breaker box updates on an architectural change

Start a new chat (still with `demo-app/` as the workspace) and request a change that actually alters how the app persists data.

> Replace the in memory `tasks` array in `server.js` so tasks are read from and saved to a local file `data/tasks.json` (with an override via the `DATA_FILE` environment variable). Make sure `test.mjs` uses an isolated temporary file in `os.tmpdir()` so local data is never touched, and that all tests pass.

Because the storage model changed, the tripwire in `AGENTS.md` triggers. Inspect your project folder when the agent finishes:

1. `ARCHITECTURE.md` exists in `demo-app/` (under 45 lines) covering modules, data flow, and fixed architectural boundaries without fragile line numbers.
2. `docs/adr.md` has `## ADR 001` with Status, Context, Decision, and Consequences explaining why local JSON storage was chosen, how `DATA_FILE` isolates tests, and the limitation for concurrent processes.
3. If you left the `Stop` hook from Lab 8 enabled, it also ran `test.mjs` and `prettier --check .` automatically before the agent was allowed to finish.

> **Note.** You may not see `data/tasks.json` in the folder until you start the server yourself, because the tests use a temporary file via `DATA_FILE`. Run `npm start`, open `http://localhost:4000`, add or toggle a task, and verify that `data/tasks.json` now persists on disk across server restarts.

## Step 6. Take back the keyboard in 30 seconds

Experience how this feels when you or a teammate return to the project three weeks later to write code by hand.

Start a **brand new, empty chat** in `demo-app/` and send this message:

> Read `ARCHITECTURE.md` and `docs/adr.md` and give me a short five point technical briefing on how storage, data flow, and security fit together before I keep coding myself.

In a few seconds, you have a complete picture of the modules, ownership, and pitfalls without the agent reading the entire codebase. That is what owning your code feels like.

Commit your finished setup in Git (from inside `demo-app/`) before moving on to the final module.

```bash
git add .
git commit -m "Complete Module 5 with architecture-docs and file storage in demo-app"
```
