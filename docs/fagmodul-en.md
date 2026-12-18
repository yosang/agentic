# Agent Skills Workshop

A hands on workshop for developers and teams who want to move from one off chat prompts to a repeatable workflow for AI coding agents. The workshop builds on open standards (`AGENTS.md` and `agentskills.io`) and GitHub's guide [Build once, run on any agent](https://github.blog/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/), including **Proof Agent** and **Data Forge**.

The full workshop is available online at [agentic.yosmel.no](https://agentic.yosmel.no) and runs at your own pace, completely free and doable without a credit card. You build your skills, scripts, and manifests step by step inside a dedicated `lab/` folder and test directly against the included zero dependency `demo-app/` server without risking code in your own projects.

## What this workshop covers

When you use AI through loose chat messages, your rules disappear as soon as the window closes. When you dump every rule into one large project file, the context window fills with noise and precision drops as tasks grow.

In this workshop you learn to structure agent assisted development across **three levels of control**. You combine portable `.agents/skills/` folders using `SKILL.md` and progressive disclosure at **Level 1**, lean `AGENTS.md` files for always on project rules at **Level 2**, and mechanical hooks (`PreToolUse` and `Stop`) plus GitHub Actions at **Level 3**. You also set up an independent review agent with zero chat history that inspects raw `git diff` output before commit, along with passive architecture documentation (`ARCHITECTURE.md` and `docs/adr.md`) that keeps manual handover effortless. The same setup works across Google Antigravity, GitHub Copilot in VS Code, Cursor, and Claude Code.

## What you will build

The workshop includes a short onboarding section, five core modules, a bonus production module, and an optional closing challenge in a real codebase. All you need is Node.js, Git, and an AI coding tool of your choice.

| Module | What you build | Estimated time |
| :--- | :--- | :--- |
| Welcome | Introduction, open source workflow with fork, and setup of a free agent tool | About 20 min |
| Module 1. Foundations | Your first `AGENTS.md` enforcing modular CSS in `my-website/`, your first portable `SKILL.md` (`clean-ui`), and automatic discovery via `.agents/skills/` | 1 to 1.5 hours |
| Module 2. Proof Agent | A deterministic check script (`copy-guard` with `check-copy.mjs`), an independent verifier (`proof-verify` with `prepare-diff.mjs` and `proof.json`), automatic verification in `demo-app/`, and the three control levels | 1.5 to 2 hours |
| Module 3. Data Forge | The `project-init` scanner (`discover.mjs` and `project.manifest.json`), the phased `feature-slice` workflow with `references/`, manual API testing, Prettier in Phase 3, and autonomous execution in `demo-app/` | 2 to 2.5 hours |
| Module 4. Orchestration | A lean Level 2 `AGENTS.md`, `.prettierignore`, `proof-verify` wired into Phase 3, a `PreToolUse` safety guard (`guard-command.mjs`), a `Stop` quality gate (`verify-stop.mjs`), and a real CI pipeline (`.github/workflows/ci.yml`) | About 1 hour |
| Module 5. Ownership | An `AGENTS.md` tripwire, the `architecture-docs` skill, a module overview in `ARCHITECTURE.md`, and compact architecture decision records (ADRs) in `docs/adr.md` with isolated `DATA_FILE` tests | 30 to 45 min |
| Module 6. Production (bonus) | Upgrade `demo-app` into a fullstack workspace using `ui-craft` references, an honest 80/20 everyday setup, a real production example (`ramma`), all primary sources, and an optional Pull Request challenge | About 45 min |

## What you walk away with

When finished, you have a complete, tool agnostic control system you can drop straight into your own projects and team repositories.

1. You can guide an AI agent across three clear control levels using short, focused `AGENTS.md` files and portable `.agents/skills/` folders that load detailed instructions only when relevant.
2. You can write small, deterministic Node scripts that catch violations with exit code `0` or `1`, and block destructive commands or unformatted/failing code using local hooks and GitHub Actions.
3. You can run an independent verifier (**Proof Agent**) with no chat history that checks raw `git diff` against project rules in `proof.json` and returns `PASS`, `FAIL`, or `PARTIAL` with exact line numbers.
4. You can separate project facts into `project.manifest.json` (**Data Forge**), ship features in three controlled phases with an approved plan, and know when manifests and separate `proof.json` files are actually worth it.
5. You keep clear ownership of your codebase through a quiet `AGENTS.md` tripwire, `ARCHITECTURE.md`, and concise ADRs in `docs/adr.md`.

## How to get started

1. Open the course portal at [agentic.yosmel.no](https://agentic.yosmel.no). Your progress is saved locally in your browser with no login required.
2. Fork the repository at [github.com/yosang/agentic](https://github.com/yosang/agentic) to your own GitHub account and clone your fork locally.
3. Open the project in your preferred agent tool and start Module 1. You can complete the entire workshop for free without a credit card using **Google Antigravity** or **GitHub Copilot Free in VS Code**, or use **Cursor** or **Claude Code**.

Plan for about **6.5 to 8 hours** of focused time in total including the bonus module.

---

Created by **Yosmel Chiang** ([LinkedIn](https://www.linkedin.com/in/yosmel-chiang/), [yosmel.no](https://yosmel.no), [MIT License](../LICENSE)).
