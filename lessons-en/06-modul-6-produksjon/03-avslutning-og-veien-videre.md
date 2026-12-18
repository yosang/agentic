---
title: "Wrap up and next steps"
description: "A summary of the full chain you built, how to apply it day to day, a final challenge, and how to contribute."
order: 3
duration: "6 min"
kind: "fagstoff"
---

## Congratulations, you made it

You have worked your way from your very first `AGENTS.md` to a complete, practical development workflow with short phases, independent verification, local hooks, CI, `ARCHITECTURE.md`, and `ADRs`.

## The full chain you built

Instead of loose tips inside a chat window, you now have an architecture where every piece has a clear job.

| Part of the chain | Where it lives | What it does for you |
| :--- | :--- | :--- |
| **Fixed project rules (Level 2)** | `AGENTS.md` | Keeps fixed requirements, test commands, and tripwires visible in every chat without bloating the context window |
| **Project manifest (Level 1)** | `project-init` and `project.manifest.json` | Scans `package.json` and folder structure (most useful in large monorepos or against external schemas) |
| **Phased building (Level 1)** | `feature-slice` + fresh chat per task | Enforces an approved plan in Phase 1, focused building in Phase 2, and stabilization in Phase 3 |
| **Mechanical quality gate (Level 3)** | `PreToolUse`, `Stop` hook, and `.github/workflows/ci.yml` | Blocks destructive commands locally and enforces green tests and Prettier before finishing and merging |
| **Independent review (Level 1 and 2)** | `proof-verify`, `prepare-diff.mjs`, and `proof.json` | Sends raw `git diff` to a blank verifier with no chat history that returns `PASS`, `FAIL`, or `PARTIAL` |
| **Ownership and handover (Level 1 and 2)** | `architecture-docs`, `ARCHITECTURE.md`, and `docs/adr.md` | Keeps a module overview and compact ADRs updated only when real architectural changes happen |

## Four principles that last

Behind every file and script sit four simple principles that will outlast both today's models and today's editors.

1. **Short context beats long prompts.** Progressive disclosure in `.agents/skills/` ensures the agent only loads what it actually needs right now.
2. **Let models use judgment and let scripts handle facts.** Language models excel at problem solving, not remembering mechanical rules across long chats. Small scripts, tests, linters, and formatters never slip.
3. **Use the three control levels deliberately.** **Level 1** (`SKILL.md`) for on demand workflows, **Level 2** (`AGENTS.md`) for always on project rules, and **Level 3** (hooks and GitHub Actions) as the final safety net for anything that must never slip.
4. **You own the code.** A good workflow keeps you in control so you or a teammate can take back the keyboard in 30 seconds when it matters.

When creating **brand new skills of your own**, do not start from a blank file guessing every rule up front. Solve the task once with the agent in a normal chat and correct mistakes until the result is right. Before closing the thread, ask the agent to distill what worked and the errors you fixed into a lean new `SKILL.md` under `.agents/skills/`.

Before opening a Pull Request or shipping to production, do a quick check with your editor closed. Can you explain in your own words why the data model, guardrails, and security checks are built the way they are, and keep writing in those files on your own? If not, the agent made engineering calls you were supposed to make yourself.

## Prefer video format

This workshop has also been expanded into a complete video course on **Utdannet.no** in Norwegian (*Strukturert utvikling med KI agenter*), featuring short step by step videos, quizzes, flashcards, and finished Git branches per chapter. You can find it on [my instructor profile at Utdannet.no](https://utdannet.no/kursholdere/yosmel-chiang).

## Questions, feedback, and contributions

This workshop is a living open source project, and feedback from readers makes it better for everyone who follows.

- If you have questions about the content, spotted a bug, or found an explanation unclear, open an **Issue** at [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues).
- If you have improvements, extra examples, or fixes to contribute yourself, a **Pull Request** at [github.com/yosang/agentic](https://github.com/yosang/agentic) is very welcome.

<details>
<summary>Psst... made it all the way here? Click for a small easter egg and a final challenge</summary>

So far you have worked with labs and a `demo-app` you built up yourself. If you want to test your setup on a **real codebase** already in use, try tackling the very course portal you are reading right now.

I would love a feature that lets readers **toggle the sidebar navigation** open and closed on desktop, centering the content for distraction free reading.

Here is how to approach it:

1. **Open `agentic` in its own workspace.** Create a new branch from `main` (for example `git checkout -b feature/toggle-sidebar`).
2. **Set up `.agents/skills/` and your rules.** Copy over the skills you actually need (for example `feature-slice` and `proof-verify`) into `.agents/skills/`.
3. **Build on the existing `AGENTS.md`.** The root already has an `AGENTS.md` generated by Next.js. Leave that existing block intact and append your own rules below (such as running `npm run typecheck`, following `app/globals.css`, and preserving the mobile menu).
4. **Ship and test manually.** Run `npm install` and `npm run dev`, open the portal at `http://localhost:3000`, and test thoroughly in your browser.
5. **Open a Pull Request.** Stage only the files belonging to the feature itself (leaving your `lab/` and `.agents/` exercises out) and submit a **Pull Request** at [github.com/yosang/agentic](https://github.com/yosang/agentic).

Good luck!

</details>

Congratulations again on completing the workshop, and best of luck with your future builds.
