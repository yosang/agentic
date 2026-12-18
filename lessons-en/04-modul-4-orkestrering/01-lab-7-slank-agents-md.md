---
title: "Lab 7. Lean AGENTS.md and fixed guardrails"
description: "Set up a concise Level 2 AGENTS.md, add .prettierignore, wire proof-verify into Phase 3 of feature-slice, and test the full chain in a fresh chat."
order: 1
duration: "20 min"
kind: "lab"
---

## Why a fresh chat and lean rules beat heavy state files

Remember what happened in *Manual verification* in Module 3 when you asked for a duplicate check in the same chat? The agent skipped straight past Phase 1 because the sentence `STOP and wait for approval` was only soft text inside a long conversation.

Larger setups like **Data Forge** include mechanisms for saving state files on disk across sessions. In everyday product development, however, you get far less friction and at least as much control by sticking to three simple habits:

1. **Start a fresh, clean chat for each task.** Context starts blank with zero leftover noise from the previous round.
2. **Keep a lean `AGENTS.md` under 20 lines (Level 2).** It loads automatically in every session and locks down the few rules and commands that always apply.
3. **Let mechanical hooks and CI handle the rest (Level 3).** You will build those in Lab 8 and Lab 9.

A good `AGENTS.md` does not repeat the contents of your `SKILL.md` files. It simply states what always holds true in this specific codebase and points to the checks that must run.

> **Active workspace.** Keep **`demo-app/` open as its own workspace** from the end of Module 3 (open `demo-app/` via `File` and `Open Folder` if you are not already there). Agent tools only load `AGENTS.md`, `.agents/`, and hooks from the active workspace and upward, never downward into subfolders.

## Step 1. Write a lean AGENTS.md at Level 2

Create the file `AGENTS.md` directly inside `demo-app/` and paste the content below.

```markdown
# Project rules for demo-app

This is a compact Node.js task app with a built in HTTP server.

## Fixed requirements

- The `/api/admin/export` endpoint must always require a valid `x-admin-token` and return `401` otherwise.
- Keep the server code itself free of external packages in `dependencies`. Only keep developer tools under `devDependencies`, and do not install new ones without approval.

## Mandatory checks before commit

- Run `npm run format` and `npm test`.
```

The whole file is under 15 lines. You may notice that `copy-guard` is *not* in this list. We built `copy-guard` in Module 2 as a simple first exercise in exit codes, whereas on real projects you wire your gates directly to actual tests, formatting, linting, and typechecking.

## Step 2. Add .prettierignore in demo-app

Before letting Prettier check the entire folder automatically in hooks and CI, tell it which folders and generated files to skip. Create `demo-app/.prettierignore` and paste the content below.

```text
node_modules/
data/
package-lock.json
```

This prevents Prettier from wasting time on `node_modules/`, creating noise in `package-lock.json`, or modifying local data files under `data/` that we will add in Module 5.

## Step 3. Wire proof-verify into Phase 3 of feature-slice

Open `.agents/skills/feature-slice/references/phase-3-verify.md` inside `demo-app/` and make sure Phase 3 automatically triggers independent verification whenever critical files or multiple files change.

```markdown
# Phase 3. Stabilize and verify

1. Run all available commands from `manifest.commands` in the order
   `format`, `test`, `typecheck`, `lint`, `build`. Only skip commands set to
   `null`.
2. If a command fails, fix the issue and re-run (max 3 attempts).
3. Remove any temporary debugging code or unused variables.
4. If the change touches `server.js` or three or more files, run independent
   verification following `.agents/skills/proof-verify/SKILL.md` before proposing a commit.
5. Report the exact files changed and which commands passed.
```

With that single step, you have connected planning, focused building, formatting, automated tests, and independent diff review into a clean, lightweight chain.

## Step 4. Test the full chain end to end in demo-app

Start a **brand new chat** with `demo-app/` as the active workspace and send this user level request, without mentioning `GET /api/tasks`, `AGENTS.md`, `proof-verify`, or phases.

> Add the ability to filter tasks by all, active, and completed.

Notice the effect of asking from the **user's perspective** instead of narrowly at the API level. In Phase 1, the plan includes `server.js`, filter buttons in `public/index.html`, and tests in `test.mjs`, and stops before a single line of code is written. Had you only asked for a query parameter on `GET /api/tasks`, `feature-slice` would have stuck strictly to the plan and left `public/index.html` untouched.

Approve the plan and watch each step kick in: `npm run format`, `npm test`, and independent `proof-verify` review because `server.js` was modified.

Optionally start the server with `npm start`, test the filter buttons in your browser at `http://localhost:4000`, and stop the server with `Ctrl + C`.

Commit your changes from Lab 7 inside `demo-app/` before moving on, so the filter feature and the new `AGENTS.md` are saved in Git before we test hooks in Lab 8.

```bash
git add .
git commit -m "Add lean AGENTS.md, prettierignore, and task filter"
```

> **Before moving to Lab 8.** Keep **`demo-app/` open as the active workspace** in your editor so we can add a safety guard (`PreToolUse`) and a quality gate (`Stop` hook) right inside `demo-app/`.
