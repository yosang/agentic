# Agent Skills Practical Module

A hands on workshop for developers and students who want to move from one off chat prompts to a repeatable workflow for AI agents. The module builds on GitHub's guide [Build once, run on any agent](https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/), including **Proof Agent** and **Data Forge**.

The full course is available online at [agentic.yosmel.no](https://agentic.yosmel.no) and runs at your own pace. You build every exercise inside a dedicated `lab/` folder and test against the included `demo-app/` server without risking code in your own projects.

## What this module covers

When you use AI through loose chat messages, your rules disappear as soon as the window closes. When you dump every rule into one large project file, the context window fills with noise and quality drops as tasks grow.

In this module you learn to combine short `AGENTS.md` files, portable `SKILL.md` folders with progressive disclosure, small Node scripts that check code mechanically, and an independent review agent that inspects raw `git diff` output before you commit. The same setup works across Antigravity, GitHub Copilot, Claude Code, and Cursor.

## What you will build

The workshop has five modules with ten core labs and hands on follow up exercises. All you need is Node.js, Git, and an AI coding tool of your choice.

| Module | What you build | Estimated time |
| :--- | :--- | :--- |
| Module 1. Foundations | Your first `AGENTS.md` enforcing clean CSS and your first portable `SKILL.md` (`clean-ui`) | 45 to 60 min |
| Module 2. Proof Agent | A deterministic check script (`copy-guard` with `check-copy.mjs`), an independent verifier (`proof-verify` with `prepare-diff.mjs` and `proof.json`), and automatic discovery inside `demo-app/` | 1.5 to 2 hours |
| Module 3. Data Forge | The `project-init` scanner, the phased `feature-slice` workflow with Prettier in Phase 3, manual testing in Postman, and automatic end to end execution in `demo-app/` | 1.5 to 2 hours |
| Module 4. Orchestration | Mechanical phase checks with a state file (`.build-state/`), automated checks in GitHub Actions, project rules in `AGENTS.md`, and lifecycle hooks | 1 to 1.5 hours |
| Module 5. Ownership | An `AGENTS.md` guardrail, a searchable code map in `docs/README.md`, and a compact decision log in `developerlog.md` | 30 to 45 min |

## What you walk away with

After finishing all five modules, you have a working toolkit you can drop straight into school assignments, exams, and production codebases.

1. You can guide an AI agent with short, focused `AGENTS.md` and `SKILL.md` files that load only when relevant.
2. You can write small Node scripts with zero heavy dependencies that catch issues mechanically with exit code `0` or `1`.
3. You can run an independent verifier that checks raw `git diff` against project rules and returns `PASS`, `FAIL`, or `PARTIAL` with exact line numbers.
4. You can separate project metadata into a manifest and build new features in short phases with formatting, automated tests, and saved state across sessions.
5. You keep clear ownership of your codebase through a searchable code map and short architecture notes.

## How to get started

1. Open the course portal at [agentic.yosmel.no](https://agentic.yosmel.no). Your progress is saved locally in your browser.
2. Fork the repository at [github.com/yosang/agentic](https://github.com/yosang/agentic) to your own GitHub account and clone it locally.
3. Open it in the agent tool you already use (Antigravity, GitHub Copilot, Claude Code, or Cursor) and start Module 1.

Plan for about **5.5 to 7 hours** of focused time in total. You can complete it over a quiet weekend or take one module per week alongside classes and work.
