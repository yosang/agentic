---
title: "Lab 11. Upgrade demo-app into a workspace (bonus)"
description: "Combine the full control system with a ui-craft design reference and modular CSS rules to turn demo-app into a polished fullstack task workspace."
order: 1
duration: "30 min"
kind: "lab"
---

## From bare practice list to real tool

The backend of `demo-app` now has file backed storage, tests, diff verification, local hooks, CI, `ARCHITECTURE.md`, and `docs/adr.md`. The frontend, however, still looks like a plain exercise list.

In this bonus lab, we bring the whole workshop full circle. We plug in a real design reference from the open skills repository [yosang/skills](https://github.com/yosang/skills) (`ui-craft`, `lean-architecture`, `grounded-audits`, and `natural-copy`), bring our modular CSS rules from Module 1 into `demo-app/AGENTS.md`, and let the agent ship a substantial upgrade through our entire guardrail pipeline.

> **Active workspace.** Keep **`demo-app/` open as its own workspace** from Lab 10. If you have not copied `clean-ui` into `demo-app/.agents/skills/` yet, copy it over from `../lab/skills/clean-ui` first.

## Step 1. Add the nordic-light-app.md design reference

Create a `references/` folder inside `demo-app/.agents/skills/clean-ui/`, and create `nordic-light-app.md` with the design reference below.

````markdown
# Preset nordic-light-app

Reference preset in a light theme: a calm utility interface with an achromatic frame where color is strictly reserved for real status signals.

## When to use

Use for everyday utility apps that should feel clean, calm, and precise without decoration.

## Typography

- Use `Inter` (`400` to `800`) consistently across headings, labels, buttons, and numbers.
- Set `font-variant-numeric: tabular-nums` and tight tracking (`-0.025em` to `-0.03em`) on KPI counters, clocks, and tables.

## Color variables

```css
:root {
    --bg-main: #f5f5f4;
    --bg-appbar: #f5f5f4;
    --bg-drawer: #fafaf9;
    --bg-card: #ffffff;
    --bg-card-alt: #f0f0ee;
    --border-subtle: rgba(17, 24, 39, 0.09);
    --border-hover: rgba(17, 24, 39, 0.24);
    --text-main: #16181d;
    --text-muted: #6b7280;
    --brand-primary: #16181d;
    --brand-primary-fg: #ffffff;
    --brand-soft: rgba(22, 24, 29, 0.06);
    --status-ok: #15803d;
    --status-warn: #b45309;
    --status-danger: #dc2626;
    --radius-lg: 12px;
    --radius-md: 10px;
    --radius-sm: 6px;
}
```

## Surfaces, geometry, and rhythm

- Use `#16181d` for primary buttons, active tabs, active filters, and `hover` borders. Never tint menus or plain info labels with decorative brand color.
- Reserve green (`#15803d`), amber (`#b45309`), and red (`#dc2626`) strictly for real state signals (done, warning, high priority, or error). Render neutral metadata in calm muted gray.
- Place flat `#ffffff` cards on `#f5f5f4` canvas with a `1px` border (`rgba(17, 24, 39, 0.09)`), zero drop shadows, zero gradients, and `6px` to `12px` border radius.
- Never repeat the same control or status in two places on the same screen.
````

Next, open `demo-app/.agents/skills/clean-ui/SKILL.md` and add a single pointer at the bottom of the UI/CSS rules (progressive disclosure):

```markdown
- For light themed utility apps, read the design reference in `references/nordic-light-app.md`.
```

## Step 2. Bring the CSS structure from Module 1 into AGENTS.md

Open `demo-app/AGENTS.md` and append these fixed frontend boundaries at the bottom (adapted for `public/` and allowing a separate JavaScript file):

```markdown
## UI rules

- Keep HTML, CSS, and JS in separate files under `public/`. No inline `style=""` attributes or `<style>`/`<script>` blocks.
- `public/css/styles.css` must only contain `@import url(...)` lines, no direct CSS rules.
- Place base layers (`variables.css`, `reset.css`, and `layout.css`) inside `public/css/imports/`, and split components into dedicated CSS files under `public/css/`.
- Keep colors, spacing, and radii as CSS variables under `:root` in `variables.css` and reuse them consistently.
- Write mobile first, responsive CSS.
```

## Step 3. Plan, build, and verify through the full control system

Start a **brand new chat** with `demo-app/` as the active workspace and send this request:

> Upgrade demo-app from a simple exercise list into a clean task workspace.
>
> Add priority (low, medium, high), category, search, filter tabs, and simple summary stats. Existing tasks in data/tasks.json must continue working.

Watch everything you built across the workshop kick in together:

1. **Phase 1 (plan):** The agent reads `ARCHITECTURE.md`, `feature-slice`, and the `clean-ui` reference, then stops with a concrete plan covering both backend (backward compatible normalization, `GET /api/tasks` with filtering and stats, safe static file serving from `public/`) and modular frontend before editing a single file.
2. **Phase 2 (build):** After approval, the agent extends `server.js`, `test.mjs`, and builds the new frontend in `public/index.html`, `public/css/`, and `public/js/app.js`. Meanwhile `PreToolUse` guards the terminal.
3. **Phase 3 (verify and ownership):**
   - `npm run format` and `npm test` run automatically.
   - `proof-verify` audits the raw `git diff` (since `server.js` and multiple files changed).
   - `architecture-docs` updates `ARCHITECTURE.md` and adds `ADR 002` in `docs/adr.md` because the data model and static serving changed.
   - The `Stop` hook confirms that both tests and `prettier --check .` are green before the agent finishes.

## Step 4. Test like a real user in the browser

Start the server inside `demo-app/` and open `http://localhost:4000`:

```bash
npm start
```

Test the full flow manually: create a task with priority and category, search, switch filter tabs, mark a task complete, delete a task, and reload (`F5`) to confirm everything persists in `data/tasks.json`.

Stop the server with `Ctrl + C` and commit the finished workspace in Git:

```bash
git add .
git commit -m "Upgrade demo-app into a fullstack workspace with modular frontend"
```
