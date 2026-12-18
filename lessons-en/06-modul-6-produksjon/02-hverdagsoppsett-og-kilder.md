---
title: "Everyday setup (80/20) and sources"
description: "What you actually use on real projects day to day, what you can safely skip, a real production example, and all primary sources behind the workshop."
order: 2
duration: "10 min"
kind: "fagstoff"
---

## Workbench versus day to day engineering

Throughout this workshop you built each mechanism from scratch in plain Node.js so nothing feels like black magic. In everyday product development, however, you do **not** need to install every single layer in every single repository.

Here is the honest breakdown of the 80/20 core that delivers the most value every day (taking roughly 15 minutes to set up), versus patterns you can safely skip in standard single repo projects.

| Tool from the workshop | Use in everyday projects (80/20 core) | When you need the full version or can skip it |
| :--- | :--- | :--- |
| Lean `AGENTS.md` (20 to 50 lines) | **Always in from day 1.** Locks down build and test commands, folder layout, and the few architectural boundaries that apply to every task. | Keep it short and move anything task specific out into skills so context stays clean. |
| Portable skills in `.agents/skills/` (`SKILL.md`) | **Always in.** Package 3 to 5 reusable skills for code quality, UI guidelines, security audits, and phased building. | Use `references/` so heavy details load only when a task actually triggers them. |
| Short plan before code (`feature-slice` or Plan Mode) + fresh chat | **Always in for new features.** Stop and approve a short plan before editing files, and start a fresh chat per task. | Handle tiny copy fixes and obvious one liners directly without three phase ceremony. |
| Local hooks (`PreToolUse` and `Stop`) and GitHub Actions | **Always in.** Block destructive shell commands (`git reset --hard`, `git push --force`) with `PreToolUse`, and enforce green tests and Prettier in a `Stop` hook and CI. | `copy-guard` in Module 2 was a simple first exercise in exit codes. At work, wire hooks and CI directly to real tests, formatting, linting, and typechecking. |
| Independent review of raw `git diff` (`proof-verify`) | **Use before Pull Requests and on sensitive code** (auth, billing, access control, and data models). | In single repos, the review session can read rules straight from `AGENTS.md`. A separate `proof.json` is most useful when a shared CI check spans many repos. |
| Project scanner and `project.manifest.json` (`discover.mjs`) | **Safely skip in standard single repos.** Modern agents read `package.json` or `tsconfig.json` directly in a second. | Bring it back for large monorepos with many packages, or external data warehouses and schemas the agent cannot see locally. |
| `ARCHITECTURE.md` and `docs/adr.md` (`ADR`) | **Always worth the 30 minutes it takes.** Gives both new teammates and fresh agent sessions an instant overview of modules and why key choices were made. | Update only when module structure, security, or storage changes, never on routine commits. |

## What this looks like in a real production project

It is easy to show tidy rules on a small practice app, so here is a concrete example from the production project **ramma** (built with React, TypeScript, Zustand, Vite, Tailwind, Vercel, Supabase, Stripe, Cloudflare R2, and a GPU worker on Modal):

- **`AGENTS.md` (46 lines):** Still under 50 lines, even with billing, cloud export, and a video pipeline.
- **`ARCHITECTURE.md` (29 lines):** The exact same three sections as in Module 5 (modules, data flow, and fixed architectural boundaries), zero line numbers.
- **`docs/adr.md` (43 lines):** Six short ADRs capturing real production calls (atomic credit model in Supabase, isolated dev bridge, R2 and GPU masking, SVG sanitization against XSS, and server enforced free tier).
- **`proof.json` (26 lines):** `alwaysVerify` on `api/`, `supabase/`, `workers/`, `vercel.json`, and `.env`, with rules guarding billing columns, SVG injection, and shell injection.

Equally important is what is **not** there: no `project-init`, no `project.manifest.json`, and no heavy `copy-guard` hook. `package.json`, `oxlint`, `tsc -b`, and `vite build` do that job.

## Primary sources per module

Everything in this workshop builds on open industry standards, peer reviewed research, and battle tested engineering patterns.

### Context window and why long chats break (Welcome)

- **Nelson F. Liu et al. (Stanford University and UC Berkeley, TACL 2024)** in [Lost in the Middle](https://arxiv.org/abs/2307.03172) documents how language models lose track of rules and facts placed in the middle of long contexts.
- **Anthropic Engineering** in [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices) and [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) outlines short sessions, lean project files, and the *Explore, Plan, Code, Commit* loop.
- **Birgitta Böckeler (Thoughtworks / MartinFowler.com)** in [Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html) reviews how structured instructions, skills, and narrow tasks steer coding agents in engineering teams.

### Open standards for AGENTS.md and SKILL.md (Module 1)

- **The AGENTS.md standard** at [agents.md](https://agents.md/) (originally launched by OpenAI and continued under the Linux Foundation's *Agentic AI Foundation* alongside Anthropic and Block) defines a tool agnostic convention for machine readable project rules.
- **The Agent Skills specification** at [agentskills.io](https://agentskills.io/specification) (originally developed by Anthropic and donated as an open standard to the *Agentic AI Foundation*) defines `.agents/skills/<name>/SKILL.md` with progressive disclosure, `scripts/`, and `references/`.
- **Andrea Griffiths (GitHub) and Shishir Tewari (Procore)** in [Build once, run on any agent](https://github.blog/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/) on the GitHub Blog show how teams build portable skills running across GitHub Copilot, Claude Code, and Cursor.

### Deterministic scripts and independent diff review (Module 2)

- **Andrea Griffiths (GitHub)** and the open repo [AndreaGriffiths11/proof-agent](https://github.com/AndreaGriffiths11/proof-agent) introduce separating the builder agent from the verifier agent so the verifier only inspects raw `git diff` and outputs `PASS`, `FAIL`, or `PARTIAL`.
- **Anthropic Engineering** in [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) describes the *Evaluator Optimizer* pattern, where a separate evaluator checks output without being biased by the generator's explanations.
- **Yosmel Chiang** and the open skills library [yosang/skills](https://github.com/yosang/skills) (`grounded-audits`, `lean-architecture`, `ui-craft`, and `natural-copy`) document practical rules against invented nitpicks during code review (*Zero Findings Is a Valid Outcome*).

### Manifest driven discovery and phased building (Module 3)

- **Shishir Tewari (Procore)** and the open framework [tewarishishir/dataforge](https://github.com/tewarishishir/dataforge) show how project specific facts and schemas can live in a separate manifest so build skills stay reusable across environments.
- **Dan North** in [Spike and Stabilize](https://dannorth.net/blog/on-craftsmanship/) describes shipping a thin vertical slice end to end and then stabilizing with tests and cleanup in small steps.

### Local lifecycle hooks and automated CI (Module 4)

- **Anthropic documentation** for [Claude Code Hooks](https://docs.anthropic.com/en/docs/claude-code/hooks) documents lifecycle events like `PreToolUse`, `PostToolUse`, and `Stop` for deterministically blocking dangerous commands and requiring tests before exit.
- **Visual Studio Code documentation** for [Agent Hooks in GitHub Copilot](https://code.visualstudio.com/docs/copilot/customization/hooks) covers how editors discover and run local hooks automatically in an open workspace.
- **Corridor's** technical overview [Guide to Hooks](https://www.corridor.dev/learn/hooks) compares safety guards and loop prevention flags across modern coding agents.

### Technical ownership with ARCHITECTURE.md and ADRs (Module 5)

- **Alex Kladov (`matklad`, creator of `rust-analyzer`)** in [ARCHITECTURE.md](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html) (2021) explains how a concise root document should map coarse modules, data flow, and fixed invariants without brittle line numbers.
- **Michael Nygard (Cognitect)** in [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) (2011) introduced **Architecture Decision Records (ADRs)** as short, version controlled notes capturing status, context, decision, and consequences right in the codebase.
