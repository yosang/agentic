---
title: "The breaker box"
description: "How to solve the handover problem after weeks of AI assisted development by separating active context from passive documentation with ARCHITECTURE.md and ADRs."
order: 1
duration: "7 min"
kind: "fagstoff"
---

## The handover problem

When you let agents build features for weeks, a new problem shows up the day you or a teammate want to take over the keyboard to change authentication or the data model. The code works, yet nobody remembers which modules own the logic or why a particular solution was chosen.

Think of a contractor renovating your house while you are at work. You do not need a written report every time they drive a screw or swap a light bulb. That is what `git log` is for. If the contractor moves the main shutoff valve or wires a new main circuit, however, the label chart inside the **breaker box** must be updated before the day ends.

Two common mistakes in AI driven projects are either generating lengthy reports on every single commit, or stuffing `AGENTS.md` with pages of documentation.

## Active context versus passive documentation

The entire trick is to never mix what the agent must hold in its head on every single message with the reference sheet sitting quietly on disk. Instead of inventing something custom, we use two established engineering patterns:

| Part | File in the project | Role and context cost |
| :--- | :--- | :--- |
| The tripwire | `AGENTS.md` (3 to 4 lines) | **Active context.** Costs almost nothing day to day because the agent ignores it on routine tasks and only reacts when security, data model, storage, or module structure changes. |
| The module overview | `ARCHITECTURE.md` | **Passive documentation (0 tokens normally).** A concise bird's eye view under 45 lines covering coarse grained modules, data flow, and fixed architectural boundaries. |
| The decision log | `docs/adr.md` | **Passive documentation (0 tokens normally).** Short **Architecture Decision Records (ADRs)** explaining *why* key choices were made and what trade offs they carry. |

## The two established patterns

1. **`ARCHITECTURE.md` (Alex Kladov / `matklad`, 2021).** In the classic essay [ARCHITECTURE.md](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html), the creator of `rust-analyzer` explains that a great architecture file stays short and describes what *rarely* changes: coarse modules, primary data flow, and invariants. Avoid exact line numbers and small helper functions, because they go stale the moment code shifts.
2. **Architecture Decision Records in `docs/adr.md` (Michael Nygard, 2011).** In [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), Nygard introduced short, version controlled notes living right inside the repo. Each decision answers four concise bullets: **Status**, **Context**, **Decision**, and **Consequences**.

When you or a new teammate open the repository a month later, you spend 30 seconds reading `ARCHITECTURE.md` and `docs/adr.md` and immediately know the modules, boundaries, and reasoning. In the next lesson, you will build this entire loop in `demo-app`.
