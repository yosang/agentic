---
title: "Lab 9. GitHub Actions and reuse"
description: "Set up a real CI pipeline in GitHub Actions with npm ci, Prettier, and npm test, plus a short checklist for reusing skills in your own projects."
order: 3
duration: "20 min"
kind: "lab"
---

## Why checks also belong in GitHub Actions

Local hooks protect you while working inside your own editor. When you also add the same deterministic checks at **Level 3** in **GitHub Actions**, you catch issues even if someone on the team pushes quickly from another machine without local hooks configured.

You might wonder why you need traditional CI when you can wire AI agents straight into GitHub pull requests. The difference is predictability.

A GitHub Action is 100 percent deterministic because it runs `npm ci`, `npx prettier --check .`, and `npm test` mechanically with exit code `0` or `1`. It does not hallucinate, costs zero tokens, and can be enforced as a required check before any branch merges into `main`.

It is also identical for the entire team. The workflow lives in `.github/workflows/` and runs the same way for everyone who pushes, regardless of editor or model, or whether they wrote the code entirely by hand.

> **Active workspace.** Work from the root folder `agentic` so `.github/workflows/` lands at the very root of your Git repository.

## Step 1. Add a real CI pipeline in GitHub Actions

Create `.github/workflows/ci.yml` at the root of the project and paste the configuration below.

```yaml
name: CI quality check

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: demo-app
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Install dependencies
        run: npm ci

      - name: Check formatting with Prettier
        run: npx prettier --check .

      - name: Run integration tests
        run: npm test
```

Note two practical details here:

1. We use `npm ci` instead of `npm install` so CI installs the exact versions locked in `demo-app/package-lock.json` (therefore do not add `package-lock.json` to `.gitignore`).
2. We wire CI to **real project tools** (Prettier and tests) instead of `copy-guard`. In Module 2 you built `copy-guard` to learn how deterministic scripts and exit codes work under the hood. In production you connect hooks and CI straight to your actual tests, formatter, linter, and typechecker (optionally adding small custom scripts for leaked API keys or broken links).

## Step 2. Commit, push, and inspect Actions on GitHub

Run a quick local check inside `demo-app/` first (`npm run format` and `npm test`) so you know everything passes. Then stage `lab/`, `demo-app/`, and `.github/` and push to your fork on GitHub.

```bash
git add lab demo-app .github
git commit -m "Add hooks and GitHub Actions CI pipeline"
git push
```

Open your fork on GitHub in your browser and click the **Actions** tab at the top (click the green confirmation button if GitHub asks you to enable workflows the first time in a fork). You will see **CI quality check** finish with a green checkmark in seconds.

If you are working locally only without a GitHub fork, the `git commit` above is enough to leave `demo-app/` clean before Module 5.

## Checklist before reusing a skill in your own projects

The folders now sitting in `demo-app/.agents/skills/` and `lab/skills/clean-ui` already use local `.agents/skills/` paths and can be copied straight into new projects. See [Where should skills live](/lessons/01-modul-1-grunnlaget/06-hvor-bor-skills) when choosing between project level and global placement.

Run through these four quick questions before sharing or copying a skill:

1. Does `SKILL.md` contain zero project names, zero hardcoded paths to `lab/`, and zero secrets?
2. Is the main `SKILL.md` short (under 100 to 150 lines) with detailed phases kept in `references/`?
3. Does the `description` at the top clearly state both *what* the skill does and *when* it should activate?
4. Do all scripts in `scripts/` return exit code `0` on pass and `1` on violation?

If you can answer yes to all four, you have built a clean, portable Agent Skill. Your orchestration chain is now in place both locally and in CI. In the next module, we solve what happens when an agent has been shipping code for weeks and you need to take back the keyboard without losing your bearings.
