---
title: "About the workshop"
description: "Who I am, what we are going to build across the modules, and what you will be able to do when you finish."
order: 1
duration: "5 min"
kind: "fagstoff"
---

<div class="author-intro">
  <img src="/images/portrait.jpg" alt="Portrait of Yosmel Chiang" loading="eager" />
  <p>
    My name is <strong>Yosmel Chiang</strong>, and I am a fullstack developer. You can find my projects at <a href="https://yosmel.no" target="_blank" rel="noreferrer">yosmel.no</a>, read more about how I use AI in my day to day work at <a href="https://yosmel.no/ai" target="_blank" rel="noreferrer">yosmel.no/ai</a>, and connect with me on <a href="https://www.linkedin.com/in/yosmel-chiang/" target="_blank" rel="noreferrer">LinkedIn</a>.
  </p>
</div>

## What this workshop is about

Most developers use AI through one off prompts that vanish as soon as the chat closes. This workshop takes you from zero to a practical, reusable setup for **Agent Skills** based on the ideas in GitHub's guide [Build once, run on any agent](https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/), including **Proof Agent** and **Data Forge**.

Everything is structured as a practical workshop for developers and teams, without unnecessary theory. You build everything step by step inside the `lab/` folder and test directly against the included practice project `demo-app/`, without risking any code in your own projects.

## What you can do when you finish

Once you have worked through the labs and the practical checkpoints in between, you walk away with five concrete skills you can bring straight into your own projects and team.

1. You can write short `AGENTS.md` files and lean `SKILL.md` folders with progressive loading that work the same way across Antigravity, GitHub Copilot, Claude Code, and Cursor.
2. You can build small, fixed check scripts that catch mistakes mechanically with exit code `0` or `1`.
3. You can set up an independent reviewer agent (**Proof Agent**) that checks raw `git diff` against project rules without seeing the worker agent's own explanation.
4. You can separate project data into its own manifest (**Data Forge**), guide larger features through short phases, and protect your codebase with local hooks (`PreToolUse` and `Stop`) and GitHub Actions.
5. You can keep full ownership of your own codebase through a tripwire in `AGENTS.md`, a module overview in `ARCHITECTURE.md`, and compact architecture decisions in `docs/adr.md`.

## How long it takes

The workshop takes around **6.5 to 8 hours** of focused time if you write, run, and test everything yourself including the bonus module.

| Part | Estimated time | Pace alongside work |
| :--- | :--- | :--- |
| Welcome | About 20 min | Quick intro, fork, and picking a free agent tool |
| Module 1. Foundations | 1 to 1.5 hours | A calm session with plain HTML, CSS, `AGENTS.md`, and your first `SKILL.md` |
| Module 2. Proof Agent | 1.5 to 2 hours | An evening with your first Node script and independent review |
| Module 3. Data Forge | 2 to 2.5 hours | An evening with a manifest, `feature-slice`, manual testing, and Prettier |
| Module 4. Orchestration | About 1 hour | One session with a lean `AGENTS.md`, local hooks, and CI |
| Module 5. Ownership | 30 to 45 min | A short session with `ARCHITECTURE.md`, `ADRs`, and handover |
| Module 6. Production (bonus) | About 45 min | Upgrade `demo-app` with `ui-craft`, review the 80/20 setup, and primary sources |

If you want to go through it quickly, you can finish the whole workshop in a quiet weekend. If you do it alongside regular work, you will get through everything in two to three weeks without rushing.

> **Prefer video?** This workshop is also available as a full video course in Norwegian on **Utdannet.no** (*Strukturert utvikling med KI agenter*) with short step by step videos, quizzes, and finished Git branches per chapter. See [my instructor profile at Utdannet.no](https://utdannet.no/kursholdere/yosmel-chiang).

## How to get started

You can read and check off your progress through the whole workshop at [agentic.yosmel.no](https://agentic.yosmel.no). Your progress saves automatically in your browser via `localStorage`.

Before we fork the repo and set up our tools, the next lesson looks at the real reason this workshop exists, and why real software development takes far more than a long chat.
